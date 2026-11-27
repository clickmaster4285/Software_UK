"use client";
// components/cms/ErpPreviewRefresh.jsx
// Live refresh for /erp-preview inside the ERP page editor. The editor posts
// { type: "erp-preview:refresh" } after each change; the draft is fetched
// again (router.refresh re-renders the server page without a reload) and
// { type: "erp-preview:refreshed" } is posted back. Only messages from the
// allowed ERP admin origins are accepted. If the ERP gets no answer within 3 s
// it reloads the frame itself, so this is an optimization only.
import { useRouter } from "next/navigation";
import { useEffect, useRef, useTransition } from "react";

export default function ErpPreviewRefresh({ allowedOrigins = [] }) {
    const router = useRouter();
    const [pending, startTransition] = useTransition();
    // Editors waiting for "erp-preview:refreshed".
    const waiting = useRef([]);
    // A new array arrives on every refresh: key the effects on its contents so
    // "ready" is sent once and the listener isn't re-attached each time.
    const originsKey = allowedOrigins.join(",");

    useEffect(() => {
        if (window.parent === window)
            return;
        for (const origin of originsKey.split(",").filter(Boolean)) {
            try {
                window.parent.postMessage({ type: "erp-preview:ready" }, origin);
            }
            catch {
                // Origin mismatch: the message is simply not delivered.
            }
        }
    }, [originsKey]);

    useEffect(() => {
        const allowed = originsKey.split(",").filter(Boolean);
        const onMessage = (event) => {
            if (!allowed.includes(event.origin))
                return;
            if (event.data?.type !== "erp-preview:refresh")
                return;
            waiting.current.push({ source: event.source, origin: event.origin });
            startTransition(() => router.refresh());
        };
        window.addEventListener("message", onMessage);
        return () => window.removeEventListener("message", onMessage);
    }, [originsKey, router]);

    // Once the refreshed draft has rendered, tell every waiting editor.
    useEffect(() => {
        if (pending)
            return;
        const replies = waiting.current;
        while (replies.length) {
            const { source, origin } = replies.shift();
            try {
                source?.postMessage({ type: "erp-preview:refreshed" }, origin);
            }
            catch {
                // The editor window went away.
            }
        }
    }, [pending]);

    return null;
}
