'use client';
// components/cms/ErpPageEdits.jsx
// Applies published ERP "edited page" instructions (text, rich text with
// coloured words, images, styles, section moves/removals/duplicates, added and
// custom sections, copy & paste and icons) to the current
// route's DOM in the browser, the same way the ERP's page-edits.js loader does
// (ERP backend services/digitalOperations/externalPageEdits.service.js). Mounted once in
// the root layout so it covers code-owned and CMS pages, on first load and on
// every client-side navigation. Renders nothing.
//
// React safety: every change is recorded and reverted in the layout-effect
// cleanup. React runs that cleanup during the commit's mutation phase, and this
// component sits before <main> in <body>, so the DOM is back to the shape React
// expects before React patches or removes the old route's nodes. Removals only
// hide (display: none), moved nodes go back to their original parent and
// sibling, and copies and added sections (data-erp-clone) are removed, so
// React's tree is never left inconsistent and nothing leaks into the next page.
import { usePathname } from 'next/navigation';
import { useLayoutEffect } from 'react';
import { isCopyId, isCopySelector, isSafeImageUrl, isSafeStyle, isSafeThemeStyle, normalizeEditPath, safeCustomCss, } from '@/lib/erp-edits-shared';
import { sanitizeErpHtml } from '@/components/cms/erp-html';
const CACHE_TTL_MS = 60_000;
const MAX_HIDE_MS = 1500;
const MAX_WAIT_FOR_DOM_MS = 1500;
const API = '/api/erp-edits';
// How often an open page checks the ERP for newly published edits.
const LIVE_POLL_MS = Math.max(2000, Number(process.env.NEXT_PUBLIC_ERP_LIVE_POLL_MS) || 5000);
const warn = (...args) => {
    if (process.env.NODE_ENV !== 'production')
        console.warn('[erp-edits]', ...args);
};
let pathsCache = null;
const editsCache = new Map();
// No result is kept: a request is only shared while it is still loading (the
// list starts loading when the bundle runs and the first route reuses it).
// Every navigation after that asks again, so ERP publishes show immediately.
const fresh = (c) => !!c && c.value === undefined && Date.now() - c.at < CACHE_TTL_MS;
async function getJson(url) {
    const res = await fetch(url, { cache: 'no-store', headers: { Accept: 'application/json' } });
    if (!res.ok)
        throw new Error(`${url} responded ${res.status}`);
    return (await res.json()) ?? {};
}
function editedPaths() {
    if (fresh(pathsCache))
        return pathsCache;
    const entry = {
        at: Date.now(),
        promise: getJson(API)
            .then((json) => new Set((Array.isArray(json.paths) ? json.paths : []).filter((p) => typeof p === 'string')))
            .catch((error) => {
            warn('could not load edited pages list', error);
            return new Set();
        }),
    };
    entry.promise.then((value) => (entry.value = value));
    pathsCache = entry;
    return entry;
}
function pageEdits(path) {
    const cached = editsCache.get(path);
    if (fresh(cached))
        return cached.promise;
    const promise = getJson(`${API}?path=${encodeURIComponent(path)}`).then((json) => Array.isArray(json.edits) ? json.edits : []);
    const entry = { at: Date.now(), promise };
    promise.then((value) => (entry.value = value)).catch(() => editsCache.delete(path));
    editsCache.set(path, entry);
    return promise;
}
// Start loading the list as soon as the client bundle runs.
if (typeof window !== 'undefined')
    editedPaths();
function query(selector) {
    try {
        const el = document.querySelector(selector);
        return el && 'style' in el ? el : null;
    }
    catch {
        return null; // invalid selector
    }
}
/**
 * Resolves every selector against the current (original) DOM, before any
 * change. Copy selectors are deferred (null) and never count as missing.
 */
function resolveAll(edits) {
    const resolved = [];
    let missing = 0;
    const resolve = (selector) => (isCopySelector(selector) ? null : query(selector));
    const found = (selector, el) => !!el || isCopySelector(selector);
    for (const edit of edits) {
        const el = resolve(edit.selector);
        const target = edit.type === 'sectionMove' ? resolve(edit.target) : undefined;
        if (!found(edit.selector, el) || (edit.type === 'sectionMove' && !found(edit.target, target))) {
            missing++;
            continue;
        }
        resolved.push({ edit, el, target });
    }
    return { resolved, missing };
}
/**
 * Waits (briefly) until the route's content is in the DOM: resolves as soon as
 * every selector matches, or with whatever matched at the deadline.
 */
function waitForTargets(edits, isCancelled) {
    return new Promise((resolve) => {
        let result = resolveAll(edits);
        if (result.missing === 0)
            return resolve(result.resolved);
        let frame = 0;
        const finish = () => {
            observer.disconnect();
            clearTimeout(timer);
            cancelAnimationFrame(frame);
            resolve(isCancelled() ? [] : result.resolved);
        };
        const observer = new MutationObserver(() => {
            if (frame)
                return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                result = resolveAll(edits);
                if (result.missing === 0 || isCancelled())
                    finish();
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });
        const timer = setTimeout(() => {
            if (result.missing)
                warn(`${result.missing} edit target(s) not found on this page`);
            finish();
        }, MAX_WAIT_FOR_DOM_MS);
    });
}
/* ---------------------------- apply / revert ---------------------------- */
// Containers that manage their own layout; makeRoomForCopy leaves them alone.
const SLIDER_CLASS = /swiper|slick|carousel|owl-|splide|flickity|glide/i;
const MAX_ROOM_DEPTH = 12;
// Text/border settings on a table, its body or a row also go on its cells.
// Mirrors targetsFor in the ERP styleUtils.js.
const TABLE_PART = /^(TABLE|THEAD|TBODY|TFOOT|TR)$/;
const CELL_PROPERTY = /^(font-family|font-size|font-weight|font-style|line-height|letter-spacing|text-transform|text-align|border-color)$/;
// Responsive/lazy image attributes that would bring the old file back.
const LAZY_SRC = ['data-src', 'data-lazy-src', 'data-original', 'data-lazy', 'data-ll-src', 'data-orig-src', 'data-pagespeed-lazy-src', 'data-actualsrc', 'data-echo'];
const LAZY_SRCSET = ['data-srcset', 'data-lazy-srcset', 'data-ll-srcset'];
const LAZY_BACKGROUND = ['data-bg', 'data-background', 'data-bg-image', 'data-background-image', 'data-lazy-background', 'data-ll-bg'];
/*
 * Sections added in the ERP editor ("insert") and pasted copies of them.
 * REFERENCE_SECTION_CSS is addSectionStyle from the ERP's page-edits.js,
 * copied verbatim (layout, tables, a.erp-btn buttons, .erp-cards grid,
 * image-left/right), so the live page matches the editor preview. Typography
 * and button colours come from each section's `theme` (the site's own fonts,
 * sampled by the editor). SITE_SECTION_CSS only restores what Tailwind's
 * preflight resets (heading sizes, links, quotes, rules) using this site's
 * tokens; theme rules are more specific and win over it.
 */
const SECTION_STYLE_ID = 'erp-section-style';
const REFERENCE_SECTION_CSS = ".erp-section{box-sizing:border-box;width:100%;max-width:1200px;margin:48px auto;padding:0 20px}.erp-section>*:first-child{margin-top:0}.erp-section p{margin:0 0 12px}.erp-section h2,.erp-section h3,.erp-section h4{margin:24px 0 12px}.erp-section ul,.erp-section ol{margin:12px 0;padding-left:1.5em}.erp-section ul{list-style:disc}.erp-section ol{list-style:decimal}.erp-section img{display:block;max-width:100%;height:auto;margin:16px 0}.erp-section table{width:100%;border-collapse:separate;border-spacing:0;margin:16px 0;border:1px solid rgba(127,127,127,.35);overflow:hidden}.erp-section th,.erp-section td{border:0 solid rgba(127,127,127,.35);border-right-width:1px;border-bottom-width:1px;padding:10px 12px;text-align:left;vertical-align:top}.erp-section tr>:last-child{border-right-width:0}.erp-section tr:last-child>*{border-bottom-width:0}.erp-section th{font-weight:600;background:rgba(127,127,127,.08)}.erp-section td p,.erp-section th p{margin:0}.erp-section a.erp-btn{display:inline-block;margin:8px 12px 8px 0;padding:12px 24px;border:2px solid var(--erp-btn-bg,#ea580c);border-radius:var(--erp-btn-radius,8px);background:var(--erp-btn-bg,#ea580c);color:var(--erp-btn-color,#fff);font-weight:600;line-height:1.2;text-decoration:none;cursor:pointer}.erp-section a.erp-btn:hover{opacity:.88}.erp-section [style*='text-align:center']>a.erp-btn,.erp-section [style*='text-align: center']>a.erp-btn{margin:8px 6px}.erp-section [style*='text-align:right']>a.erp-btn,.erp-section [style*='text-align: right']>a.erp-btn{margin:8px 0 8px 12px}.erp-section a.erp-btn.erp-btn-outline{background:transparent;color:var(--erp-btn-bg,#ea580c)}.erp-section .erp-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;margin:24px 0}.erp-section .erp-card{box-sizing:border-box;padding:24px;border:1px solid rgba(127,127,127,.25);border-radius:12px;background:rgba(127,127,127,.04)}.erp-section .erp-card>*:first-child{margin-top:0}.erp-section .erp-card>*:last-child{margin-bottom:0}.erp-section .erp-card img{margin:0 0 16px;border-radius:8px}.erp-section.erp-layout-image-left,.erp-section.erp-layout-image-right{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:repeat(var(--erp-text-rows,1),auto) 1fr;column-gap:40px;align-items:start}.erp-layout-image-left>*{grid-column:2}.erp-layout-image-left>img:first-of-type{grid-column:1;grid-row:1/-1}.erp-layout-image-right>*{grid-column:1}.erp-layout-image-right>img:first-of-type{grid-column:2;grid-row:1/-1}.erp-layout-image-left>img:first-of-type,.erp-layout-image-right>img:first-of-type{width:100%;height:auto;margin:0;align-self:center}@media (max-width:767px){.erp-section.erp-layout-image-left,.erp-section.erp-layout-image-right{display:block}.erp-layout-image-left>img:first-of-type,.erp-layout-image-right>img:first-of-type{margin:16px 0}}";
const SITE_SECTION_CSS = [
    '.erp-section h1{margin:24px 0 12px;font-size:2.5rem;line-height:1.1}',
    '.erp-section h2{font-size:2.25rem;line-height:1.15}',
    '.erp-section h3{font-size:1.5rem;line-height:1.25}',
    '.erp-section h4{font-size:1.25rem;line-height:1.3}',
    '.erp-section li{margin:4px 0}',
    '.erp-section li::marker{color:var(--accent)}',
    '.erp-section a:not(.erp-btn){color:var(--primary);text-decoration:underline;text-decoration-color:var(--primary);text-underline-offset:4px}',
    '.erp-section strong,.erp-section b{font-weight:600}',
    '.erp-section blockquote{margin:16px 0;padding-left:16px;border-left:4px solid var(--accent)}',
    '.erp-section hr{margin:24px 0;border:0;border-top:1px solid var(--border)}',
    '.erp-section figcaption{margin-top:8px;font-size:.875rem;color:#737373}',
    // Icons from the ERP icon library keep the size chosen in the editor.
    '.erp-icon{flex-shrink:0;vertical-align:middle}',
    '.erp-icon>svg.erp-icon-svg{display:block;width:100%;height:100%;max-width:none}',
    '@media (max-width:767px){.erp-section h1{font-size:2rem}.erp-section h2{font-size:1.875rem}.erp-section table{display:block;overflow-x:auto}}',
].join('');
const SECTION_CSS = REFERENCE_SECTION_CSS + SITE_SECTION_CSS;
// Text in cells and list items is wrapped in <p> by the editor; it follows the cell.
const INHERIT_INNER_PARAGRAPH = 'font-family:inherit;font-size:inherit;font-weight:inherit;font-style:inherit;' +
    'line-height:inherit;letter-spacing:inherit;text-transform:inherit;color:inherit';
function ensureSectionStyle() {
    if (document.getElementById(SECTION_STYLE_ID))
        return;
    const style = document.createElement('style');
    style.id = SECTION_STYLE_ID;
    style.textContent = SECTION_CSS;
    document.head.appendChild(style);
}
// "btn" theme: colours and corners become the CSS variables a.erp-btn uses.
const BUTTON_VARIABLES = {
    'background-color': '--erp-btn-bg',
    color: '--erp-btn-color',
    'border-radius': '--erp-btn-radius',
};
const THEME_TAG = /^(h[1-4]|p|li|th|td|btn)$/;
/** CSS for one added section's typography (and button style), scoped to that section. */
function sectionThemeCss(edit) {
    if (!isCopyId(edit.id))
        return '';
    const scope = `.erp-section[data-erp-clone="${edit.id}"]`;
    const declarations = (styles, rename) => styles.map(([property, value]) => `${rename ? rename[property] : property}:${value}`).join(';');
    const rules = edit.theme
        .filter(([tag]) => THEME_TAG.test(tag))
        .map(([tag, all]) => {
        const styles = all.filter(([property, value]) => isSafeThemeStyle(property, value));
        if (!styles.length)
            return '';
        if (tag !== 'btn')
            return `${scope} ${tag}{${declarations(styles)}}`;
        const colours = styles.filter(([property]) => BUTTON_VARIABLES[property]);
        const text = styles.filter(([property]) => !BUTTON_VARIABLES[property]);
        return ((colours.length ? `${scope}{${declarations(colours, BUTTON_VARIABLES)}}` : '') +
            (text.length ? `${scope} a.erp-btn{${declarations(text)}}` : ''));
    })
        .join('');
    if (!rules)
        return '';
    return `${rules}${scope} th p,${scope} td p,${scope} li p{${INHERIT_INNER_PARAGRAPH}}`;
}
const isFixedPosition = (el) => /^(absolute|fixed|sticky)$/.test(getComputedStyle(el).position);
const isSlider = (node) => typeof node.className === 'string' && SLIDER_CLASS.test(node.className);
const cloneExists = (id) => !!document.querySelector(`[data-erp-clone="${id}"]`);
/**
 * Top of the content around the child: it and the in-flow elements before it.
 * Mirrors contentTop in the ERP page-edits.js.
 */
function contentTop(child) {
    let top = child.getBoundingClientRect().top;
    for (let item = child.previousElementSibling; item; item = item.previousElementSibling) {
        const rect = item.getBoundingClientRect();
        if (rect.height && !isFixedPosition(item))
            top = Math.min(top, rect.top);
    }
    return top;
}
/**
 * How far down from the top of the node its padding or an overlaid header
 * (positioned, not part of the content) reaches. Mirrors coveredTop.
 */
function coveredTop(node, child) {
    const box = node.getBoundingClientRect();
    const style = getComputedStyle(node);
    let covered = parseFloat(style.paddingTop) + parseFloat(style.borderTopWidth) || 0;
    const y = box.top + 2;
    if (y < 0 || y > window.innerHeight || !document.elementsFromPoint)
        return covered;
    for (const at of [0.1, 0.5, 0.9]) {
        for (const element of document.elementsFromPoint(box.left + box.width * at, y)) {
            if (element.contains(node) || child.contains(element) || element.contains(child))
                continue;
            const rect = element.getBoundingClientRect();
            if (rect.height >= box.height * 0.6 || rect.top > box.top + 2)
                continue;
            for (let item = element; item && item !== node; item = item.parentElement) {
                if (isFixedPosition(item)) {
                    covered = Math.max(covered, rect.bottom - box.top);
                    break;
                }
            }
        }
    }
    return covered;
}
/**
 * Lowest allowed top for the content holding the element in each ancestor,
 * taken before the content changes. Mirrors topGaps.
 */
function topGaps(element) {
    const gaps = [];
    let child = element;
    let node = element?.parentElement ?? null;
    for (let depth = 0; node && node !== document.body && depth < MAX_ROOM_DEPTH; depth++) {
        if (isSlider(node))
            break;
        const gap = contentTop(child) - node.getBoundingClientRect().top;
        gaps.push({ node, child, gap: Math.min(gap, coveredTop(node, child) + 24) });
        child = node;
        node = node.parentElement;
    }
    return gaps;
}
class EditSession {
    // Original style attribute of every element touched (restored last).
    styles = new Map();
    // Structural changes (text, moves, copies), undone in reverse order.
    undo = [];
    // [element, gaps] that may have outgrown a fixed-height box (makeRoom).
    grow = [];
    setStyle(el, property, value) {
        if (!this.styles.has(el))
            this.styles.set(el, el.getAttribute('style'));
        el.style.setProperty(property, value, 'important');
    }
    /** The step's element: resolved up front, or looked up now for copy selectors. */
    live(selector, early) {
        const el = early ?? (isCopySelector(selector) ? query(selector) : null);
        return el?.isConnected ? el : null;
    }
    /** Sets (or removes, for null) an attribute; revert puts the previous value back. */
    setAttr(el, name, value) {
        const original = el.getAttribute(name);
        this.undo.push(() => {
            if (original === null)
                el.removeAttribute(name);
            else
                el.setAttribute(name, original);
        });
        if (value === null)
            el.removeAttribute(name);
        else
            el.setAttribute(name, value);
    }
    replaceContent(el, content) {
        const nodes = Array.from(el.childNodes);
        this.undo.push(() => el.replaceChildren(...nodes));
        // Elements added inside this one by earlier steps (e.g. an icon pasted
        // into a heading) stay where they were: before or after the new text.
        const kept = Array.from(el.children).filter((child) => child.hasAttribute('data-erp-clone'));
        const leading = kept.filter((child) => !Array.from(el.childNodes)
            .slice(0, Array.prototype.indexOf.call(el.childNodes, child))
            .some((n) => !kept.includes(n) && (n.nodeType === Node.ELEMENT_NODE || n.nodeValue?.trim())));
        const trailing = kept.filter((child) => !leading.includes(child));
        const list = content instanceof DocumentFragment ? Array.from(content.childNodes) : content;
        el.replaceChildren(...leading, ...list, ...trailing);
    }
    editImage(el, edit) {
        const { image, backgroundImage } = edit;
        if (image && el.tagName === 'IMG') {
            if (isSafeImageUrl(image.src)) {
                this.setAttr(el, 'src', image.src);
                // next/image and lazy loaders would load the old file from these.
                for (const name of ['srcset', 'sizes', ...LAZY_SRCSET])
                    if (el.hasAttribute(name))
                        this.setAttr(el, name, null);
                for (const name of LAZY_SRC)
                    if (el.hasAttribute(name))
                        this.setAttr(el, name, image.src);
                el.closest('picture')
                    ?.querySelectorAll('source')
                    .forEach((source) => {
                    if (source.hasAttribute('srcset'))
                        this.setAttr(source, 'srcset', null);
                });
            }
            if (typeof image.alt === 'string')
                this.setAttr(el, 'alt', image.alt);
        }
        if (isSafeImageUrl(backgroundImage)) {
            this.setStyle(el, 'background-image', `url("${backgroundImage}")`);
            for (const name of LAZY_BACKGROUND)
                if (el.hasAttribute(name))
                    this.setAttr(el, name, null);
        }
    }
    editElement(el, edit) {
        this.editImage(el, edit);
        if (typeof edit.html === 'string') {
            // Rich text (links, paragraphs, bold, coloured words…), sanitized again here.
            this.replaceContent(el, sanitizeErpHtml(edit.html));
        }
        else if (typeof edit.text === 'string') {
            // Plain text: every line break shows as a new line.
            const content = [];
            edit.text.split('\n').forEach((line, i) => {
                if (i)
                    content.push(document.createElement('br'));
                content.push(document.createTextNode(line));
            });
            this.replaceContent(el, content);
        }
        for (const [property, value] of edit.styles) {
            if (!isSafeStyle(property, value))
                continue;
            let targets = [el];
            if (property === 'color' || property === 'text-decoration') {
                // Colour and decoration also go on descendants so theme rules on inner
                // links/spans can't override them; words coloured in the text editor
                // (span[data-erp-color]) keep their own colour.
                targets = [el, ...el.querySelectorAll('*')].filter((target) => {
                    if (property !== 'color')
                        return true;
                    const coloured = target.closest('[data-erp-color]');
                    return !(coloured && coloured !== el && el.contains(coloured));
                });
            }
            else if (TABLE_PART.test(el.tagName) && CELL_PROPERTY.test(property)) {
                targets = [el, ...el.querySelectorAll('th,td')];
            }
            for (const target of targets)
                if ('style' in target)
                    this.setStyle(target, property, value);
        }
    }
    /** Adds a node React doesn't know about; it is always taken out again on cleanup. */
    place(node, anchor, position) {
        if (position === 'before')
            anchor.before(node);
        else if (position === 'inside')
            anchor.appendChild(node);
        else if (position === 'start')
            anchor.insertBefore(node, anchor.firstChild);
        else
            anchor.after(node);
        this.undo.push(() => node.remove());
    }
    addStyle(css, id) {
        const style = document.createElement('style');
        style.setAttribute('data-erp-style', id);
        style.textContent = css;
        document.head.appendChild(style);
        this.undo.push(() => style.remove());
    }
    /** New section written in the ERP editor, placed before/after the anchor. */
    insert(anchor, edit) {
        if (!isCopyId(edit.id) || cloneExists(edit.id))
            return;
        ensureSectionStyle();
        const custom = edit.kind === 'custom';
        const section = document.createElement('section');
        section.className = custom ? 'erp-section erp-custom' : 'erp-section';
        section.setAttribute('data-erp-clone', edit.id);
        if (edit.layout)
            section.classList.add(`erp-layout-${edit.layout}`);
        section.append(sanitizeErpHtml(edit.html, custom ? 'custom' : 'normal'));
        // Image left/right: the image spans every text row.
        const textRows = section.children.length - (section.querySelector(':scope > img') ? 1 : 0);
        section.style.setProperty('--erp-text-rows', String(Math.max(textRows, 1)));
        const gaps = topGaps(anchor);
        this.place(section, anchor, edit.position);
        this.grow.push([section, gaps]);
        const theme = sectionThemeCss(edit);
        if (theme)
            this.addStyle(theme, edit.id);
        // The user's own CSS (validated by the parser), nested in the section's
        // selector (& is the section), after the theme so it wins.
        const customCss = custom ? safeCustomCss(edit.css) : '';
        if (customCss)
            this.addStyle(`.erp-section[data-erp-clone="${edit.id}"]{${customCss}}`, edit.id);
    }
    /** Copy & paste of any element, or an icon from the ERP icon library. */
    paste(anchor, edit) {
        if (!isCopyId(edit.id) || cloneExists(edit.id))
            return;
        const fragment = sanitizeErpHtml(edit.html, 'custom');
        const looseText = Array.from(fragment.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && n.nodeValue.trim());
        let pasted;
        if (fragment.children.length === 1 && !looseText) {
            pasted = fragment.firstElementChild;
        }
        else {
            pasted = document.createElement('div');
            pasted.appendChild(fragment);
        }
        pasted.setAttribute('data-erp-clone', edit.id);
        // A copy of a section added in the editor keeps its base layout.
        if (pasted.matches('.erp-section') || pasted.querySelector('.erp-section') || pasted.matches('.erp-icon') || pasted.querySelector('.erp-icon'))
            ensureSectionStyle();
        const gaps = topGaps(anchor);
        this.place(pasted, anchor, edit.position);
        this.grow.push([pasted, gaps]);
    }
    move(el, target, position) {
        const parent = el.parentNode;
        if (!parent || target === el || el.contains(target))
            return;
        const next = el.nextSibling;
        this.undo.push(() => {
            try {
                if (next && next.parentNode === parent)
                    parent.insertBefore(el, next);
                else if (!next)
                    parent.appendChild(el);
            }
            catch (error) {
                warn('could not restore moved section', error);
            }
        });
        if (position === 'before')
            target.before(el);
        else
            target.after(el);
    }
    duplicate(el, id) {
        if (!isCopyId(id) || cloneExists(id))
            return;
        const copy = el.cloneNode(true);
        copy.setAttribute('data-erp-clone', id);
        const gaps = topGaps(el);
        this.place(copy, el, 'after');
        this.makeRoomForCopy(copy, gaps);
    }
    /* ----- let fixed-height boxes grow (mirrors the ERP page-edits.js) ----- */
    coverBackground(node) {
        const style = getComputedStyle(node);
        if (style.backgroundImage !== 'none' && /^auto/.test(style.backgroundSize))
            this.setStyle(node, 'background-size', 'cover');
    }
    /** Sets height:auto only when that actually makes the box grow. */
    liftFixedHeight(node) {
        if (node.style.getPropertyPriority('height') === 'important' && node.style.height !== 'auto')
            return; // a height set in the editor
        const height = node.getBoundingClientRect().height;
        const saved = ['height', 'max-height'].map((p) => [p, node.style.getPropertyValue(p), node.style.getPropertyPriority(p)]);
        const recorded = this.styles.has(node);
        this.setStyle(node, 'height', 'auto');
        this.setStyle(node, 'max-height', 'none');
        if (node.getBoundingClientRect().height <= height + 1) {
            // Didn't grow: not a fixed height. Put the inline values back.
            for (const [p, value, priority] of saved) {
                if (value)
                    node.style.setProperty(p, value, priority);
                else
                    node.style.removeProperty(p);
            }
            if (!recorded)
                this.styles.delete(node);
            return;
        }
        this.coverBackground(node);
    }
    /**
     * A fixed-height hero with centred or bottom-aligned content grows upwards
     * (under the header) when the content gets longer: grow the box until the
     * content is clear of the header/padding again. Mirrors keepTopGaps.
     */
    keepTopGaps(gaps) {
        for (const { node, child, gap } of gaps || []) {
            if (!node.isConnected || !node.contains(child))
                continue;
            if (node.style.getPropertyPriority('height') === 'important' && node.style.height !== 'auto')
                continue;
            const lostNow = () => gap - (contentTop(child) - node.getBoundingClientRect().top);
            let grew = false;
            // Centred content only moves down by half the extra height.
            let factor = 1;
            for (let tries = 0; tries < 4; tries++) {
                const lost = lostNow();
                const height = parseFloat(getComputedStyle(node).height);
                if (lost <= 1 || !Number.isFinite(height))
                    break;
                const add = Math.ceil(lost * factor);
                this.setStyle(node, 'min-height', `${height + add}px`);
                const moved = lost - lostNow();
                if (moved <= 0.5)
                    break;
                grew = true;
                factor = Math.min(add / moved, 4);
            }
            if (grew)
                this.coverBackground(node);
        }
    }
    /**
     * Lifts fixed heights, no-wrap rows and horizontal clipping on the copy and
     * its ancestors so new or longer content isn't hidden. Sliders are left alone.
     */
    makeRoomForCopy(copy, gaps) {
        this.keepTopGaps(gaps);
        if (copy !== document.body &&
            !/auto|scroll/.test(getComputedStyle(copy).overflowY) &&
            copy.scrollHeight > copy.clientHeight + 1) {
            this.liftFixedHeight(copy);
        }
        let node = copy.parentElement;
        for (let depth = 0; node && node !== document.body && depth < MAX_ROOM_DEPTH; depth++, node = node.parentElement) {
            if (isSlider(node))
                break;
            const style = getComputedStyle(node);
            let box = node.getBoundingClientRect();
            if (style.display.includes('flex') &&
                style.flexDirection.startsWith('row') &&
                style.flexWrap === 'nowrap' &&
                copy.getBoundingClientRect().right > box.right + 1) {
                this.setStyle(node, 'flex-wrap', 'wrap');
            }
            const copyBox = copy.getBoundingClientRect();
            box = node.getBoundingClientRect();
            if (copyBox.bottom > box.bottom + 1)
                this.liftFixedHeight(node);
            if (copyBox.right > box.right + 1 && /hidden|clip/.test(style.overflowX)) {
                this.setStyle(node, 'width', 'auto');
                this.setStyle(node, 'max-width', 'none');
            }
        }
    }
    makeRoom() {
        for (const [el, gaps] of this.grow)
            if (el.isConnected)
                this.makeRoomForCopy(el, gaps);
    }
    apply(resolved) {
        const changesText = (edit) => edit.text !== undefined || edit.html !== undefined;
        // Layout before the text changes, to keep heroes from growing upwards.
        const gapsFor = new Map();
        for (const { edit, el } of resolved) {
            if (edit.type === 'elementEdit' && el && changesText(edit))
                gapsFor.set(edit, topGaps(el));
        }
        // 1. Element edits on the original page (text + styles).
        for (const { edit, el } of resolved) {
            if (edit.type !== 'elementEdit' || isCopySelector(edit.selector))
                continue;
            const live = this.live(edit.selector, el);
            if (live)
                this.editElement(live, edit);
        }
        // 2. Moves, removals, duplicates, added sections and pastes, in order.
        //    Copy selectors (copies, added sections, pasted elements) resolve now.
        for (const { edit, el, target } of resolved) {
            if (edit.type === 'elementEdit')
                continue;
            const live = this.live(edit.selector, el);
            if (!live)
                continue;
            if (edit.type === 'sectionRemove') {
                this.setStyle(live, 'display', 'none');
            }
            else if (edit.type === 'sectionMove') {
                const liveTarget = this.live(edit.target, target);
                if (liveTarget)
                    this.move(live, liveTarget, edit.position);
            }
            else if (edit.type === 'sectionDuplicate') {
                this.duplicate(live, edit.id);
            }
            else if (edit.type === 'sectionInsert') {
                this.insert(live, edit);
            }
            else if (edit.type === 'sectionPaste') {
                this.paste(live, edit);
            }
        }
        // 3. Last: element edits on copies, added sections and pasted elements.
        for (const { edit } of resolved) {
            if (edit.type !== 'elementEdit' || !isCopySelector(edit.selector))
                continue;
            const live = this.live(edit.selector, null);
            if (!live)
                continue;
            if (changesText(edit))
                gapsFor.set(edit, topGaps(live));
            this.editElement(live, edit);
        }
        // 4. Changed text may no longer fit a fixed-height box (e.g. a hero).
        for (const { edit, el } of resolved) {
            if (edit.type !== 'elementEdit' || !changesText(edit))
                continue;
            const live = this.live(edit.selector, isCopySelector(edit.selector) ? null : el);
            if (live)
                this.grow.push([live, gapsFor.get(edit)]);
        }
        this.makeRoom();
    }
    revert() {
        // Reverse order: a moved node's recorded sibling may be a copy, and copies
        // may have been moved, so each change is undone against the DOM it saw.
        for (const step of this.undo.reverse())
            step();
        this.styles.forEach((original, el) => {
            if (original === null)
                el.removeAttribute('style');
            else
                el.setAttribute('style', original);
        });
        this.undo = [];
        this.grow = [];
        this.styles.clear();
    }
}
/** Hides <main> while edits load; returns an idempotent reveal function. */
function hideMain() {
    const main = document.querySelector('main');
    if (!main)
        return () => { };
    const value = main.style.getPropertyValue('opacity');
    const priority = main.style.getPropertyPriority('opacity');
    main.style.setProperty('opacity', '0', 'important');
    let revealed = false;
    const timer = setTimeout(() => reveal(), MAX_HIDE_MS);
    function reveal() {
        if (revealed)
            return;
        revealed = true;
        clearTimeout(timer);
        if (value)
            main.style.setProperty('opacity', value, priority);
        else
            main.style.removeProperty('opacity');
    }
    return reveal;
}
/* ------------------------------- component ------------------------------ */
export default function ErpPageEdits() {
    const pathname = usePathname();
    useLayoutEffect(() => {
        const path = normalizeEditPath(pathname ?? '/');
        const session = new EditSession();
        let cancelled = false;
        let reveal = () => { };
        // Live updates: what is currently applied, so a background check can tell
        // when the ERP published something new for this page.
        let applied = '[]';
        let ready = false;
        let checking = false;
        // Changed text and added sections are measured again once images and web
        // fonts have loaded (they can make the content taller).
        const makeRoom = () => {
            if (!cancelled)
                session.makeRoom();
        };
        const remeasure = () => {
            if (document.readyState !== 'complete')
                window.addEventListener('load', makeRoom, { once: true });
            document.fonts?.ready?.then(makeRoom).catch(() => { });
        };
        // When the list is already known (client navigations), hide before paint
        // so the unedited page never flashes. On a first load the list is still
        // loading, and hiding late would flash more than it hides.
        const paths = editedPaths();
        // The homepage is never hidden: its hero must show immediately.
        if (path !== '/' && paths.value?.has(path))
            reveal = hideMain();
        (async () => {
            const edited = paths.value ?? (await paths.promise);
            if (cancelled || !edited.has(path))
                return;
            const edits = await pageEdits(path);
            if (cancelled || edits.length === 0)
                return;
            const resolved = await waitForTargets(edits, () => cancelled);
            if (cancelled)
                return;
            // Reveal and apply in the same task: no paint in between, and the
            // recorded <main> style never includes the temporary opacity.
            reveal();
            session.apply(resolved);
            applied = JSON.stringify(edits);
            remeasure();
        })()
            .catch((error) => warn('could not apply edits', error))
            .finally(() => {
            reveal();
            ready = true;
        });
        // Ask the ERP again in the background (only while the tab is visible) and
        // swap in the new edits when they changed, so a publish shows on an open
        // page without a refresh. Asks per path, so a page that had no edits on
        // load picks up its first ones too.
        const check = async () => {
            if (!ready || checking || cancelled || document.visibilityState !== 'visible')
                return;
            checking = true;
            try {
                const edits = await pageEdits(path);
                const signature = JSON.stringify(edits);
                if (cancelled || signature === applied)
                    return;
                // Revert first, then resolve against the original DOM and re-apply in
                // the same task: the page never paints half-updated.
                session.revert();
                if (edits.length)
                    session.apply(resolveAll(edits).resolved);
                applied = signature;
                remeasure();
            }
            catch (error) {
                warn('could not check for new edits', error);
            }
            finally {
                checking = false;
            }
        };
        const timer = setInterval(check, LIVE_POLL_MS);
        const onVisible = () => void check();
        document.addEventListener('visibilitychange', onVisible);
        window.addEventListener('focus', onVisible);
        return () => {
            cancelled = true;
            clearInterval(timer);
            document.removeEventListener('visibilitychange', onVisible);
            window.removeEventListener('focus', onVisible);
            window.removeEventListener('load', makeRoom);
            reveal();
            session.revert();
        };
    }, [pathname]);
    return null;
}
