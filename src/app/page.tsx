import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Manifesto from '@/components/Manifesto';
import WorkShowcase from '@/components/WorkShowcase';
import Capabilities from '@/components/Capabilities';
import FeaturedCase from '@/components/FeaturedCase';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={['Investment', 'Venture Building', 'Technology & Engineering', 'Construction Intelligence', 'Singapore', 'Sydney', 'Bangalore', 'San Francisco', 'London']} />
      <Manifesto />
      <WorkShowcase />
      <Capabilities />
      <FeaturedCase />
      <AboutSection />
      <ContactSection />
    </>
  );
}
