import PageHero from '@/components/PageHero';
import NextLink from '@/components/NextLink';

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="404" title="This page is *off the map.*" lead="The page you are looking for does not exist or has moved." />
      <NextLink href="/" label="Back to home" kicker="Return" />
    </>
  );
}
