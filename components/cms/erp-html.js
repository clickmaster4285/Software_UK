// components/cms/erp-html.js
// Browser-only allow-list sanitizer for HTML from the ERP page editor. The ERP
// sanitizes on save (sanitizeArticleHtml in the ERP backend); this is defence
// in depth, so the site never trusts the API blindly. Parsing happens in an
// inert <template>, so nothing runs or loads until the clean fragment is
// inserted.
//
// Two lists, as in the ERP integration spec:
//   "normal" (default): rich-text patches and sections added in the ERP
//            (text, lists, tables, images, links/buttons, cards, coloured words).
//   "custom": custom sections ("Custom (build your own)") and pasted elements
//            (copy & paste, icons): layout tags, inline SVG, media, a few
//            embeds, and class/id/style/aria-*/data-* attributes.
import { isSafeImageUrl } from '@/lib/erp-edits-shared';

/* --------------------------------- shared -------------------------------- */

// Removed with everything inside them, in both lists.
const DROP_WITH_CONTENT = new Set([
    'script', 'style', 'object', 'embed', 'noscript', 'template', 'form', 'input', 'select', 'textarea',
    'option', 'math', 'head', 'title', 'meta', 'link', 'base', 'use', 'foreignobject', 'frame', 'frameset',
    'applet', 'portal', 'dialog',
]);
const FONT_SIZE = /^\d{1,3}(\.\d{1,2})?(px|em|rem|%)$/;
// Plain colours only (multi-colour text).
const COLOR = /^(#[0-9a-f]{3,8}|(rgb|hsl)a?\([\d\s.,%/]{1,60}\)|[a-z]{3,20})$/i;
const TEXT_ALIGN = /^(left|center|right|justify)$/;
const TARGET = /^_(blank|self|parent|top)$/;
const REL = /^[a-z\s]{1,60}$/i;

export function safeHref(value) {
    const raw = (value || '').trim();
    if (!raw)
        return '';
    if (raw.startsWith('#') || (raw.startsWith('/') && !raw.startsWith('//')))
        return raw;
    try {
        const url = new URL(raw);
        return ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol) ? url.toString() : '';
    }
    catch {
        return '';
    }
}
/** "a: b; c: d" → [["a", "b"], ["c", "d"]] (property lowercased, !important kept apart). */
function declarations(style) {
    const result = [];
    for (const part of (style || '').split(';')) {
        const i = part.indexOf(':');
        if (i < 0)
            continue;
        const property = part.slice(0, i).trim().toLowerCase();
        let value = part.slice(i + 1).trim();
        const important = /!\s*important$/i.test(value);
        if (important)
            value = value.replace(/!\s*important$/i, '').trim();
        if (property && value)
            result.push([property, value, important]);
    }
    return result;
}
const css = (list) => list.map(([p, v, important]) => `${p}:${v}${important ? ' !important' : ''}`).join(';');
function unwrap(element) {
    element.replaceWith(...Array.from(element.childNodes));
}
function rename(element, tag) {
    const replacement = element.ownerDocument.createElement(tag);
    for (const { name, value } of Array.from(element.attributes))
        replacement.setAttribute(name, value);
    replacement.append(...Array.from(element.childNodes));
    element.replaceWith(replacement);
    return replacement;
}
function cleanLink(node) {
    const href = safeHref(node.getAttribute('href'));
    if (href)
        node.setAttribute('href', href);
    else
        node.removeAttribute('href');
    // target/rel exactly as the ERP sent them; only a _blank link without rel gets one.
    const target = (node.getAttribute('target') || '').toLowerCase();
    if (TARGET.test(target))
        node.setAttribute('target', target);
    else
        node.removeAttribute('target');
    const rel = node.getAttribute('rel');
    if (rel !== null && !REL.test(rel))
        node.removeAttribute('rel');
    if (target === '_blank' && !node.getAttribute('rel'))
        node.setAttribute('rel', 'noopener noreferrer');
}
/**
 * span[data-erp-color] / font-size spans: keeps only font-size and a plain
 * colour (with their !important). Returns false when nothing allowed is left.
 */
function cleanColourSpan(span) {
    const kept = declarations(span.getAttribute('style')).filter(([property, value]) => (property === 'font-size' && FONT_SIZE.test(value)) || (property === 'color' && COLOR.test(value)));
    const coloured = span.hasAttribute('data-erp-color') && kept.some(([p]) => p === 'color');
    for (const { name } of Array.from(span.attributes))
        span.removeAttribute(name);
    if (!kept.length)
        return false;
    span.setAttribute('style', css(kept));
    if (coloured)
        span.setAttribute('data-erp-color', '');
    return true;
}

/* ------------------------------ normal list ------------------------------ */

const NORMAL_TAGS = new Set([
    'h2', 'h3', 'h4', 'p', 'br', 'hr', 'strong', 'b', 'em', 'i', 'u', 's', 'mark', 'code', 'pre',
    'blockquote', 'ul', 'ol', 'li', 'a', 'img', 'figure', 'figcaption', 'table', 'thead', 'tbody',
    'tfoot', 'tr', 'th', 'td', 'span', 'div',
]);
const NORMAL_ATTRS = {
    a: ['href', 'title', 'target', 'rel', 'class'],
    img: ['src', 'alt', 'title', 'width', 'height'],
    th: ['colspan', 'rowspan'],
    td: ['colspan', 'rowspan'],
    div: ['class'],
    p: ['style'],
    h2: ['style'],
    h3: ['style'],
    h4: ['style'],
};
const NORMAL_RENAME = { h1: 'h2', h5: 'h4', h6: 'h4' };
const BUTTON_CLASS = /^erp-btn( erp-btn-outline)?$/;
const CARD_CLASS = /^erp-cards?$/;
// Embeds and media are only allowed in custom sections; here they go with their content.
const NORMAL_DROP = new Set(['iframe', 'button', 'svg', 'video', 'audio', 'source', 'picture']);

function cleanNormal(element) {
    const tag = element.tagName.toLowerCase();
    if (DROP_WITH_CONTENT.has(tag) || NORMAL_DROP.has(tag)) {
        element.remove();
        return;
    }
    if (tag === 'span') {
        if (!cleanColourSpan(element))
            unwrap(element);
        return;
    }
    if (tag === 'div' && !CARD_CLASS.test((element.getAttribute('class') || '').trim())) {
        unwrap(element);
        return;
    }
    let node = element;
    if (NORMAL_RENAME[tag])
        node = rename(element, NORMAL_RENAME[tag]);
    else if (!NORMAL_TAGS.has(tag)) {
        unwrap(element);
        return;
    }
    const finalTag = node.tagName.toLowerCase();
    const allowed = NORMAL_ATTRS[finalTag] || [];
    for (const { name } of Array.from(node.attributes)) {
        if (!allowed.includes(name.toLowerCase()))
            node.removeAttribute(name);
    }
    if (node.hasAttribute('style')) {
        // p and h2–h4: text-align only.
        const align = declarations(node.getAttribute('style')).filter(([p, v]) => p === 'text-align' && TEXT_ALIGN.test(v.toLowerCase()));
        if (align.length)
            node.setAttribute('style', `text-align:${align[align.length - 1][1].toLowerCase()}`);
        else
            node.removeAttribute('style');
    }
    if (finalTag === 'div')
        node.setAttribute('class', node.getAttribute('class').trim());
    if (finalTag === 'a') {
        const cls = (node.getAttribute('class') || '').trim().replace(/\s+/g, ' ');
        if (BUTTON_CLASS.test(cls))
            node.setAttribute('class', cls);
        else
            node.removeAttribute('class');
        cleanLink(node);
    }
    if (finalTag === 'img') {
        if (!isSafeImageUrl(node.getAttribute('src'))) {
            node.remove();
            return;
        }
        node.setAttribute('loading', 'lazy');
        node.setAttribute('decoding', 'async');
    }
}

/* ------------------------------ custom list ------------------------------ */

const SVG_TAGS = new Set([
    'svg', 'g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon', 'defs',
    'lineargradient', 'radialgradient', 'stop', 'symbol', 'clippath', 'mask', 'title', 'desc',
]);
const CUSTOM_TAGS = new Set([
    'div', 'span', 'section', 'article', 'header', 'footer', 'aside', 'nav', 'main',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'br', 'hr',
    'strong', 'b', 'em', 'i', 'u', 's', 'mark', 'small', 'sub', 'sup', 'code', 'pre', 'blockquote',
    'q', 'cite', 'abbr', 'time', 'kbd', 'del', 'ins',
    'ul', 'ol', 'li', 'dl', 'dt', 'dd',
    'table', 'caption', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'colgroup', 'col',
    'figure', 'figcaption', 'picture', 'source', 'details', 'summary',
    'a', 'img', 'button', 'video', 'audio', 'iframe',
]);
const GLOBAL_ATTRS = new Set(['class', 'id', 'style', 'title', 'role']);
const CUSTOM_ATTRS = {
    a: ['href', 'target', 'rel'],
    img: ['src', 'alt', 'width', 'height', 'loading', 'decoding', 'srcset', 'sizes'],
    source: ['src', 'srcset', 'type', 'media', 'sizes'],
    video: ['src', 'poster', 'controls', 'autoplay', 'muted', 'loop', 'playsinline', 'preload', 'width', 'height'],
    audio: ['src', 'controls', 'autoplay', 'muted', 'loop', 'preload'],
    iframe: ['src', 'width', 'height', 'allow', 'allowfullscreen', 'loading', 'referrerpolicy', 'frameborder'],
    th: ['colspan', 'rowspan', 'scope'],
    td: ['colspan', 'rowspan'],
    col: ['span'],
    colgroup: ['span'],
    details: ['open'],
    time: ['datetime'],
    ol: ['start', 'reversed', 'type'],
    li: ['value'],
    button: ['type'],
};
const SVG_ATTRS = new Set([
    'viewbox', 'xmlns', 'width', 'height', 'fill', 'fill-rule', 'clip-rule', 'fill-opacity', 'stroke',
    'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'stroke-dashoffset',
    'stroke-miterlimit', 'stroke-opacity', 'opacity', 'd', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y',
    'x1', 'x2', 'y1', 'y2', 'points', 'transform', 'offset', 'stop-color', 'stop-opacity',
    'gradientunits', 'gradienttransform', 'preserveaspectratio', 'clip-path', 'mask', 'focusable',
    'vector-effect', 'pathlength',
]);
const IFRAME_SRC = /^https:\/\/(www\.youtube\.com\/embed\/|www\.youtube-nocookie\.com\/|player\.vimeo\.com\/|www\.google\.com\/maps)/i;
const HTTP_URL = /^https?:\/\/[^\s"'<>\\]+$/i;
const SRCSET = /^\s*https?:\/\/[^\s,"'<>\\]+(\s+\d+(\.\d+)?[wx])?(\s*,\s*https?:\/\/[^\s,"'<>\\]+(\s+\d+(\.\d+)?[wx])?)*\s*$/i;
// In style attributes: anything that could load or run code.
const BAD_STYLE = /expression|javascript:|behavior|-moz-binding|@import|<|\\/i;
// Fragment ids only (url(#gradient)) in SVG paint attributes.
const SVG_PAINT_URL = /url\(/i;
const SAFE_SVG_PAINT_URL = /^url\(#[\w-]{1,64}\)$/i;

function cleanStyleAttr(node) {
    const kept = declarations(node.getAttribute('style')).filter(([property, value]) => {
        if (BAD_STYLE.test(value))
            return false;
        // Text colour: plain colours (or a site variable) only.
        if (property === 'color' && !COLOR.test(value) && !/^var\(--[\w-]{1,60}\)$/.test(value))
            return false;
        const urls = value.match(/url\(/gi)?.length ?? 0;
        if (!urls)
            return true;
        const safe = value.match(/url\(\s*(?:"https:\/\/[^"\s)]*"|'https:\/\/[^'\s)]*'|https:\/\/[^'"\s)]*)\s*\)/gi)?.length ?? 0;
        return safe === urls;
    });
    if (kept.length)
        node.setAttribute('style', css(kept));
    else
        node.removeAttribute('style');
}
function cleanCustom(element) {
    const tag = element.tagName.toLowerCase();
    if (DROP_WITH_CONTENT.has(tag)) {
        element.remove();
        return;
    }
    const isSvg = element.namespaceURI === 'http://www.w3.org/2000/svg';
    if (isSvg ? !SVG_TAGS.has(tag) : !CUSTOM_TAGS.has(tag)) {
        // Unknown SVG children (e.g. <script> inside <svg>, <image>) go with their content.
        if (isSvg)
            element.remove();
        else
            unwrap(element);
        return;
    }
    const allowed = isSvg ? null : CUSTOM_ATTRS[tag] || [];
    for (const { name, value } of Array.from(element.attributes)) {
        const attr = name.toLowerCase();
        const ok = !attr.startsWith('on') &&
            (GLOBAL_ATTRS.has(attr) ||
                attr.startsWith('aria-') ||
                (attr.startsWith('data-') && /^data-[\w-]+$/.test(attr)) ||
                (isSvg ? SVG_ATTRS.has(attr) : allowed.includes(attr)));
        if (!ok || /javascript:|data:text\/html|vbscript:/i.test(value))
            element.removeAttribute(name);
        else if (isSvg && SVG_PAINT_URL.test(value) && !SAFE_SVG_PAINT_URL.test(value.trim()))
            element.removeAttribute(name);
    }
    if (element.hasAttribute('style'))
        cleanStyleAttr(element);
    switch (tag) {
        case 'a':
            cleanLink(element);
            break;
        case 'button':
            element.setAttribute('type', 'button');
            break;
        case 'img':
            if (!isSafeImageUrl(element.getAttribute('src'))) {
                element.remove();
                return;
            }
            break;
        case 'video':
        case 'audio':
        case 'source':
            for (const attr of ['src', 'poster']) {
                const value = element.getAttribute(attr);
                if (value !== null && !HTTP_URL.test(value))
                    element.removeAttribute(attr);
            }
            break;
        case 'iframe': {
            const src = element.getAttribute('src') || '';
            if (!IFRAME_SRC.test(src) || !HTTP_URL.test(src)) {
                element.remove();
                return;
            }
            break;
        }
        default:
            break;
    }
    for (const attr of ['srcset']) {
        const value = element.getAttribute(attr);
        if (value !== null && !SRCSET.test(value))
            element.removeAttribute(attr);
    }
}

/* -------------------------------- public --------------------------------- */

// Children first, so an unwrapped or renamed element only moves clean nodes.
function cleanChildren(parent, clean) {
    for (const child of Array.from(parent.childNodes)) {
        if (child.nodeType === Node.ELEMENT_NODE) {
            cleanChildren(child, clean);
            clean(child);
        }
        else if (child.nodeType !== Node.TEXT_NODE) {
            child.remove(); // comments, processing instructions, CDATA
        }
    }
}
/**
 * Sanitized, inert DOM fragment for ERP-authored HTML.
 * @param {string} html
 * @param {"normal" | "custom"} [list] which allow-list to use (see top of file)
 */
export function sanitizeErpHtml(html, list = 'normal') {
    const template = document.createElement('template');
    template.innerHTML = typeof html === 'string' ? html : '';
    const fragment = template.content;
    cleanChildren(fragment, list === 'custom' ? cleanCustom : cleanNormal);
    return document.importNode(fragment, true);
}
