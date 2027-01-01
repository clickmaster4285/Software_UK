// app/(landing)/blog/how-ai-is-changing-software-development-in-2027/page.js
// The article moved to /blog/how-ai-is-changing-software-development. The 301
// in next.config.mjs answers first, so this page is only a fallback and the
// folder can be deleted.
import { permanentRedirect } from 'next/navigation';

export default function MovedArticlePage() {
  permanentRedirect('/blog/how-ai-is-changing-software-development');
}
