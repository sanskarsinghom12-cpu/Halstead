import type { Metadata } from 'next';
import FAQAccordion from './FAQAccordion';
import { FAQ_GROUPS } from '@/lib/faq';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers to common questions about HALSTEAD sizing, shipping, returns, and materials.',
};

export default function FAQPage() {
  return (
    <div className="container max-w-content py-16 md:py-24">
      <div className="max-w-xl mb-14">
        <p className="eyebrow mb-3">Help Center</p>
        <h1 className="font-display text-display-2">Frequently Asked Questions</h1>
      </div>
      <FAQAccordion groups={FAQ_GROUPS} />
    </div>
  );
}
