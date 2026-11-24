// components/cms/CmsIcon.jsx
// ERP items carry an emoji ("⚡") or an icon name ("zap", "shield-check").
// The site uses Lucide line icons everywhere, so both are mapped onto Lucide;
// anything unknown gets a fitting icon from a fixed set (by position), so a
// card grid never mixes emoji with line icons.
import { createElement } from "react";
import {
    Award, BarChart3, Bot, Brain, Briefcase, Bug, Building2, Clock, Cloud, Code2, Cog, Cpu, Database,
    DollarSign, FileText, Gauge, Globe, Handshake, Headphones, Heart, Layers, Layout, Lightbulb, Link2, Lock,
    Mail, MessageSquare, Package, Palette, Phone, Puzzle, Rocket, Search, Server, Settings, ShieldCheck,
    ShoppingCart, Smartphone, Sparkles, Star, Target, Timer, TrendingUp, Trophy, Users, Wallet, Workflow,
    Wrench, Zap, CheckCircle2, Laptop, Map, Calendar, Eye, RefreshCw,
} from "lucide-react";

const EMOJI = {
    "⚡": Zap, "🛡": ShieldCheck, "🛡️": ShieldCheck, "🔒": Lock, "🔐": Lock, "🎯": Target, "🚀": Rocket,
    "💡": Lightbulb, "📈": TrendingUp, "📊": BarChart3, "⚙": Settings, "⚙️": Settings, "🔧": Wrench,
    "🛠": Wrench, "🛠️": Wrench, "🤝": Handshake, "⭐": Star, "🌟": Star, "✨": Sparkles, "💬": MessageSquare,
    "📱": Smartphone, "💻": Laptop, "🖥": Laptop, "🖥️": Laptop, "☁": Cloud, "☁️": Cloud, "✅": CheckCircle2,
    "✔": CheckCircle2, "✔️": CheckCircle2, "⏱": Timer, "⏱️": Timer, "⏰": Clock, "🕒": Clock, "🌍": Globe,
    "🌎": Globe, "🌐": Globe, "👥": Users, "👤": Users, "🧠": Brain, "🤖": Bot, "🔍": Search, "🔎": Search,
    "💰": Wallet, "💵": DollarSign, "💳": Wallet, "🎨": Palette, "📦": Package, "🔗": Link2, "❤": Heart,
    "❤️": Heart, "🏆": Trophy, "🥇": Award, "🏢": Building2, "💼": Briefcase, "📄": FileText, "📝": FileText,
    "🧩": Puzzle, "🔄": RefreshCw, "📅": Calendar, "🗺": Map, "🗺️": Map, "👁": Eye, "👀": Eye, "📞": Phone,
    "✉": Mail, "✉️": Mail, "📧": Mail, "🐞": Bug, "🐛": Bug, "🗄": Database, "🗄️": Database, "🛒": ShoppingCart,
    "🎧": Headphones, "📐": Layout, "🧱": Layers,
};

const NAMES = {
    zap: Zap, bolt: Zap, lightning: Zap, fast: Zap, shield: ShieldCheck, "shield-check": ShieldCheck,
    security: ShieldCheck, lock: Lock, target: Target, goal: Target, rocket: Rocket, launch: Rocket,
    lightbulb: Lightbulb, idea: Lightbulb, "trending-up": TrendingUp, growth: TrendingUp, chart: BarChart3,
    "bar-chart": BarChart3, analytics: BarChart3, settings: Settings, cog: Cog, gear: Settings, wrench: Wrench,
    tool: Wrench, tools: Wrench, handshake: Handshake, star: Star, sparkles: Sparkles, message: MessageSquare,
    chat: MessageSquare, smartphone: Smartphone, mobile: Smartphone, laptop: Laptop, cloud: Cloud,
    check: CheckCircle2, "check-circle": CheckCircle2, timer: Timer, clock: Clock, time: Clock, globe: Globe,
    world: Globe, users: Users, team: Users, user: Users, brain: Brain, ai: Bot, bot: Bot, search: Search,
    wallet: Wallet, money: DollarSign, dollar: DollarSign, palette: Palette, design: Palette, package: Package,
    box: Package, link: Link2, heart: Heart, trophy: Trophy, award: Award, building: Building2,
    briefcase: Briefcase, file: FileText, document: FileText, puzzle: Puzzle, refresh: RefreshCw,
    calendar: Calendar, map: Map, eye: Eye, phone: Phone, mail: Mail, email: Mail, bug: Bug,
    database: Database, server: Server, code: Code2, cpu: Cpu, layers: Layers, layout: Layout,
    workflow: Workflow, gauge: Gauge, performance: Gauge, cart: ShoppingCart, support: Headphones,
};

// Fallback set (software agency themed), picked by the card's position.
const FALLBACK = [Code2, Layers, Rocket, ShieldCheck, Workflow, Cpu, Gauge, Cloud];

export function resolveIcon(icon, index = 0) {
    const raw = typeof icon === "string" ? icon.trim() : "";
    const key = raw.toLowerCase().replace(/[\s_]+/g, "-").replace(/-icon$/, "");
    return EMOJI[raw] ?? EMOJI[raw.replace(/️/g, "")] ?? NAMES[key] ?? NAMES[key.split("-")[0]] ?? FALLBACK[index % FALLBACK.length];
}

export default function CmsIcon({ icon, index = 0, className }) {
    // The icon components are module constants (no component is created here).
    return createElement(resolveIcon(icon, index), { className, "aria-hidden": true, strokeWidth: 1.75 });
}
