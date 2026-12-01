import { notFound } from 'next/navigation';
import PortfolioPage from '@/components/portfolio-page';
import { projects } from '@/lib/archive.mjs';

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => projects.map(p => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  return project ? { title: project.title, description: project.subtitle } : {};
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  if (!projects.some(p => p.slug === slug)) notFound();
  return <PortfolioPage route={'projects/' + slug} />;
}
