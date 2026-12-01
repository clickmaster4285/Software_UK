// components/cms/CmsRichText.jsx
// Allow-list renderer for ERP rich text (bodyHtml / bioHtml).
// Nothing is injected as raw HTML: the HTML is tokenized here, text goes
// through React (escaped), only allow-listed tags are created and only these
// attributes survive:
//   <a>   validated href, plus target/rel exactly as the ERP sent them (it
//         sends same-site links without them and other-site links with
//         target="_blank" rel="noopener noreferrer"). A _blank link without
//         rel gets rel="noopener noreferrer". nofollow is never added.
//   <img> validated src, alt, and the editor's image format/size as inline
//         styles (width, max-width:100%, height:auto, float, display, margin).
//   <span> only with font-size and/or a plain colour (multi-colour text from
//         the ERP editor, span[data-erp-color]); otherwise unwrapped.
// Unknown tags are unwrapped; script-like tags are dropped with their content.
import { Fragment } from "react";
import Link from "next/link";
import { safeHref, safeImage } from "./cmsContent";

// Links: one underline, text and underline both in the site's primary colour,
// also for bold/underlined text inside the link (no second underline).
const LINK = "text-primary font-medium underline decoration-primary underline-offset-4 hover:text-accent hover:decoration-accent transition-colors [&_*]:text-inherit [&_u]:no-underline";
const LINK_ON_DARK = "text-white font-medium underline decoration-white underline-offset-4 hover:text-accent hover:decoration-accent transition-colors [&_*]:text-inherit [&_u]:no-underline";

function tagClasses(onDark) {
    const body = onDark ? "text-white/80" : "text-text-body";
    const strong = onDark ? "text-white" : "text-text-primary";
    return {
        h1: `font-heading font-bold tracking-tight text-3xl md:text-4xl mt-10 mb-4 first:mt-0 ${strong}`,
        // Accent underline bar, as on the site's own section headings.
        h2: `font-heading font-bold tracking-tight text-2xl md:text-3xl mt-12 mb-5 first:mt-0 after:mt-3 after:block after:h-1 after:w-12 after:rounded-full after:bg-accent scroll-mt-28 ${strong}`,
        h3: `font-heading font-semibold text-xl md:text-2xl mt-8 mb-3 first:mt-0 ${strong}`,
        h4: `font-heading font-semibold text-lg md:text-xl mt-6 mb-2 first:mt-0 ${strong}`,
        h5: `font-heading font-semibold text-base mt-6 mb-2 first:mt-0 ${strong}`,
        h6: `font-heading font-semibold text-sm uppercase tracking-wide mt-6 mb-2 first:mt-0 ${strong}`,
        p: `font-body text-base md:text-[17px] leading-8 mt-4 first:mt-0 ${body}`,
        ul: `font-body list-disc pl-6 mt-4 space-y-2 text-base md:text-lg marker:text-accent ${body}`,
        ol: `font-body list-decimal pl-6 mt-4 space-y-2 text-base md:text-lg marker:text-accent ${body}`,
        li: "leading-relaxed pl-1",
        blockquote: `border-l-4 border-accent pl-6 my-8 font-heading text-xl md:text-2xl ${strong}`,
        strong: `font-semibold ${strong}`,
        b: `font-semibold ${strong}`,
        em: "italic",
        i: "italic",
        u: "underline underline-offset-4",
        s: "line-through",
        mark: "bg-accent/15 text-inherit px-1 rounded",
        code: onDark ? "font-mono text-sm bg-white/10 px-1.5 py-0.5 rounded" : "font-mono text-sm bg-surface px-1.5 py-0.5 rounded",
        pre: onDark ? "font-mono text-sm bg-white/10 p-4 mt-4 overflow-x-auto rounded-xl" : "font-mono text-sm bg-surface border border-border p-4 mt-4 overflow-x-auto rounded-xl",
        hr: onDark ? "my-10 border-white/15" : "my-10 border-border",
        br: "",
        // Size/float come from the inline style; on small screens images are full width.
        img: "my-6 h-auto max-w-full rounded-xl max-md:float-none! max-md:w-full! max-md:mx-0!",
        figure: "my-6",
        figcaption: onDark ? "mt-2 text-sm text-white/60" : "mt-2 text-sm text-text-muted",
        table: "my-6 w-full border-collapse text-left text-sm md:text-base",
        thead: onDark ? "bg-white/10" : "bg-surface",
        tbody: "",
        tfoot: "",
        tr: onDark ? "border-b border-white/15" : "border-b border-border",
        th: `px-4 py-3 font-heading font-semibold ${strong}`,
        td: `px-4 py-3 align-top ${body}`,
        a: onDark ? LINK_ON_DARK : LINK,
        // Coloured words/letters: the colour comes from the inline style.
        span: "",
    };
}
/** The site's blog post typography (app/(landing)/blog/[id]). */
function articleClasses() {
    const base = tagClasses(false);
    return {
        ...base,
        h1: "font-heading mt-12 mb-4 text-3xl font-bold tracking-tight text-primary first:mt-0 scroll-mt-28",
        h2: "font-heading mt-12 mb-4 text-2xl md:text-3xl font-bold tracking-tight text-primary first:mt-0 scroll-mt-28",
        h3: "font-heading mt-8 mb-3 text-xl md:text-2xl font-semibold text-primary first:mt-0",
        h4: "font-heading mt-6 mb-2 text-lg font-semibold text-primary first:mt-0",
        p: "font-body mt-5 text-lg leading-8 text-slate-600 first:mt-0",
        ul: "font-body list-disc pl-6 mt-5 space-y-2 text-lg leading-8 text-slate-600 marker:text-accent",
        ol: "font-body list-decimal pl-6 mt-5 space-y-2 text-lg leading-8 text-slate-600 marker:text-accent",
        blockquote: "border-l-4 border-accent bg-surface rounded-r-xl px-6 py-4 my-8 font-heading text-xl text-primary",
        strong: "font-semibold text-slate-900",
        b: "font-semibold text-slate-900",
    };
}
/** Anchor id for a heading (table of contents). */
export function headingId(text) {
    return text.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");
}
const ALLOWED_TAGS = new Set(Object.keys(tagClasses(false)));
const VOID_TAGS = new Set(["br", "hr", "img"]);
const BLOCK_TAGS = new Set(["p", "h1", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "blockquote", "pre", "hr", "div", "table", "figure"]);
const DROP_TAGS = new Set([
    "script", "style", "iframe", "object", "embed", "template", "noscript",
    "svg", "math", "textarea", "select", "button", "form", "head", "title",
]);
function textOf(node) {
    return typeof node === "string" ? node : node.children.map(textOf).join("");
}
/** The h2 headings of an HTML body (text + anchor id), for a table of contents. */
export function richTextHeadings(html) {
    return parse(html)
        .children.filter((n) => typeof n !== "string" && (n.tag === "h2" || n.tag === "h1"))
        .map((n) => {
        const text = textOf(n).replace(/\s+/g, " ").trim();
        return { id: headingId(text), text };
    })
        .filter((h) => h.id);
}
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
function decodeEntities(text) {
    return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
        if (e[0] === "#") {
            const code = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
            return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : "";
        }
        return ENTITIES[e.toLowerCase()] ?? m;
    });
}
function readAttr(attrs, name) {
    const m = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i").exec(attrs);
    return m ? decodeEntities((m[1] ?? m[2] ?? m[3] ?? "").trim()) : null;
}

/* Image inline styles: only the editor's image format and size. */
const IMG_STYLE_RULES = {
    width: /^(\d{1,3}(\.\d+)?%|\d{1,4}px)$/,
    "max-width": /^100%$/,
    height: /^auto$/,
    float: /^(left|right)$/,
    display: /^block$/,
    margin: /^((-?\d{1,3}px|0|auto)(\s+|$)){1,4}$/,
    "margin-left": /^(-?\d{1,3}px|0|auto)$/,
    "margin-right": /^(-?\d{1,3}px|0|auto)$/,
    "margin-top": /^(-?\d{1,3}px|0|auto)$/,
    "margin-bottom": /^(-?\d{1,3}px|0|auto)$/,
};
const toCamel = (p) => p.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
function imageStyle(raw) {
    if (!raw)
        return undefined;
    const style = {};
    for (const decl of raw.split(";")) {
        const i = decl.indexOf(":");
        if (i < 0)
            continue;
        const prop = decl.slice(0, i).trim().toLowerCase();
        const value = decl.slice(i + 1).trim().toLowerCase();
        if (IMG_STYLE_RULES[prop]?.test(value))
            style[toCamel(prop)] = value;
    }
    return Object.keys(style).length ? style : undefined;
}
/* Multi-colour text: <span data-erp-color style="color:…; font-size:…">. */
const SPAN_FONT_SIZE = /^\d{1,3}(\.\d{1,2})?(px|em|rem|%)$/;
const SPAN_COLOR = /^(#[0-9a-f]{3,8}|(rgb|hsl)a?\([\d\s.,%/]{1,60}\)|[a-z]{3,20})$/i;
function spanStyle(raw) {
    const style = {};
    for (const decl of (raw ?? "").split(";")) {
        const i = decl.indexOf(":");
        if (i < 0)
            continue;
        const prop = decl.slice(0, i).trim().toLowerCase();
        const value = decl.slice(i + 1).replace(/!\s*important\s*$/i, "").trim();
        if (prop === "font-size" && SPAN_FONT_SIZE.test(value))
            style.fontSize = value;
        if (prop === "color" && SPAN_COLOR.test(value))
            style.color = value;
    }
    return Object.keys(style).length ? style : undefined;
}
const TARGET = /^_(blank|self|parent|top)$/;
const REL = /^[a-z\s]{1,60}$/i;

function parse(html) {
    const root = { tag: "", children: [] };
    // Stack of open elements; tag "" = unwrapped unknown element (kept for matching).
    const stack = [{ name: "#root", node: root }];
    const top = () => stack[stack.length - 1].node;
    let dropping = null;
    const token = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|[^<]+|</g;
    for (const m of html.matchAll(token)) {
        const [raw, closing, rawName, attrs = ""] = m;
        if (raw.startsWith("<!--"))
            continue;
        if (!rawName) {
            if (!dropping)
                top().children.push(decodeEntities(raw));
            continue;
        }
        const name = rawName.toLowerCase();
        const selfClosing = /\/\s*$/.test(attrs);
        if (dropping) {
            if (name === dropping.name && !selfClosing)
                dropping.depth += closing ? -1 : 1;
            if (dropping.depth === 0)
                dropping = null;
            continue;
        }
        if (closing) {
            const idx = stack.map((s) => s.name).lastIndexOf(name);
            if (idx > 0)
                stack.length = idx;
            continue;
        }
        if (DROP_TAGS.has(name)) {
            if (!selfClosing)
                dropping = { name, depth: 1 };
            continue;
        }
        // HTML's implied end tags: a block closes an open <p>, a new <li> closes the previous one.
        // Keeps the output valid (no <p> inside <p>), which React hydration requires.
        if (BLOCK_TAGS.has(name)) {
            const p = stack.map((s) => s.name).lastIndexOf("p");
            if (p > 0)
                stack.length = p;
        }
        if (name === "li" && stack[stack.length - 1].name === "li")
            stack.pop();
        // A <tr> directly in a <table> gets the <tbody> browsers would add
        // (otherwise the server HTML and React's tree differ on hydration).
        if (name === "tr" && stack[stack.length - 1].name === "table") {
            const tbody = { tag: "tbody", children: [] };
            top().children.push(tbody);
            stack.push({ name: "tbody", node: tbody });
        }
        const allowed = ALLOWED_TAGS.has(name);
        const node = { tag: allowed ? name : "", children: [] };
        if (name === "a") {
            node.href = safeHref(readAttr(attrs, "href") ?? "");
            const target = (readAttr(attrs, "target") ?? "").toLowerCase();
            const rel = readAttr(attrs, "rel") ?? "";
            node.target = TARGET.test(target) ? target : undefined;
            node.rel = REL.test(rel) ? rel.trim() : undefined;
            if (node.target === "_blank" && !node.rel)
                node.rel = "noopener noreferrer";
        }
        if (name === "img") {
            node.src = safeImage(readAttr(attrs, "src") ?? "");
            node.alt = (readAttr(attrs, "alt") ?? "").slice(0, 300);
            node.style = imageStyle(readAttr(attrs, "style"));
            if (!node.src)
                continue;
        }
        if (name === "span") {
            node.style = spanStyle(readAttr(attrs, "style"));
            if (!node.style)
                node.tag = "";
        }
        if (name === "th" || name === "td") {
            const span = (n) => {
                const v = Number(readAttr(attrs, n));
                return Number.isInteger(v) && v > 1 && v <= 50 ? v : undefined;
            };
            node.colSpan = span("colspan");
            node.rowSpan = span("rowspan");
        }
        top().children.push(node);
        if (!VOID_TAGS.has(name) && !selfClosing)
            stack.push({ name, node });
    }
    return root;
}
function render(node, key, classes, anchors = false) {
    if (typeof node === "string")
        return node;
    const children = node.children.map((child, i) => render(child, i, classes, anchors));
    const className = classes[node.tag];
    switch (node.tag) {
        case "":
            return <Fragment key={key}>{children}</Fragment>;
        case "br":
            return <br key={key}/>;
        case "hr":
            return <hr key={key} className={className}/>;
        case "img":
            // Plain <img>: rich-text images carry their own size (ERP uploads).
            // eslint-disable-next-line @next/next/no-img-element
            return node.src ? <img key={key} src={node.src} alt={node.alt ?? ""} style={node.style} className={className} loading="lazy" decoding="async"/> : null;
        case "a": {
            if (!node.href)
                return <Fragment key={key}>{children}</Fragment>;
            const extra = { ...(node.target ? { target: node.target } : {}), ...(node.rel ? { rel: node.rel } : {}) };
            // Same-site links without a target: client-side navigation.
            if (node.href.startsWith("/") && !node.target)
                return <Link key={key} href={node.href} className={className} {...extra}>{children}</Link>;
            return <a key={key} href={node.href} className={className} {...extra}>{children}</a>;
        }
        case "table":
            return (<div key={key} className="my-6 w-full overflow-x-auto">
          <table className={className.replace("my-6 ", "")}>{children}</table>
        </div>);
        case "span":
            // Inline style wins over the prose classes (e.g. link colour on [&_*]).
            return <span key={key} data-erp-color="" style={node.style}>{children}</span>;
        case "th":
        case "td": {
            const Tag = node.tag;
            return <Tag key={key} className={className} colSpan={node.colSpan} rowSpan={node.rowSpan}>{children}</Tag>;
        }
        default: {
            const Tag = node.tag;
            const id = anchors && (node.tag === "h2" || node.tag === "h1") ? headingId(textOf(node).replace(/\s+/g, " ")) || undefined : undefined;
            return <Tag key={key} id={id} className={className}>{children}</Tag>;
        }
    }
}
export default function CmsRichText({ html, className, onDark = false, variant = "section", anchors = false, }) {
    if (!html.trim())
        return null;
    const article = variant === "article";
    const classes = article ? articleClasses() : tagClasses(onDark);
    // flow-root: floated (wrapped) images stay inside the rich-text block.
    return (<div className={["flow-root", className].filter(Boolean).join(" ")}>
      {parse(html).children.map((child, i) => render(child, i, classes, article || anchors))}
    </div>);
}
