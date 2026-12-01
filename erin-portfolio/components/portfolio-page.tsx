import { renderPage } from '@/lib/views.mjs';

// The portable edition and the Next routes use the same locally authored content and markup.
export default function PortfolioPage({ route = '' }: { route?: string }) {
  return <div dangerouslySetInnerHTML={{ __html: renderPage(route) }} />;
}
