import ProjectDetail from './ProjectDetail';

export async function generateStaticParams() {
  // For static export, we'll define the known project slugs
  return [
    { slug: 'neural-trading-bot' },
    { slug: 'ai-content-generator' },
    { slug: 'blockchain-voting-system' },
    { slug: 'autonomous-drone-swarm' },
    { slug: 'autonomous-robot' },
    { slug: 'computer-vision-surveillance' },
    { slug: 'defi-yield-optimizer' },
    { slug: 'smart-home-automation' },
  ];
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  return <ProjectDetail slug={params.slug} />;
}
