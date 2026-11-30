import type { Metadata } from 'next';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'For investment opportunities, strategic partnerships and portfolio enquiries.'
};

export default function ContactPage() {
  return (
    <div className="pt-24 md:pt-32">
      <ContactSection compact />
    </div>
  );
}
