import type { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the HALSTEAD support team — order questions, sizing help, wholesale inquiries.',
};

export default function ContactPage() {
  return (
    <div className="container max-w-content py-16 md:py-24">
      <div className="max-w-xl mb-14">
        <p className="eyebrow mb-3">Contact</p>
        <h1 className="font-display text-display-2">We usually reply within a day.</h1>
        <p className="text-stone2 mt-4 leading-relaxed">
          Questions about an order, sizing, or a wholesale inquiry — reach out and a real person on our
          Chicago team will get back to you.
        </p>
      </div>

      <div className="grid md:grid-cols-[1fr_1.2fr] gap-14">
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <Mail size={18} strokeWidth={1.5} className="mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium">Email</p>
              <p className="text-sm text-stone2 mt-1">support@halstead.example.com</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Phone size={18} strokeWidth={1.5} className="mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium">Phone</p>
              <p className="text-sm text-stone2 mt-1">(312) 555-0148</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <MapPin size={18} strokeWidth={1.5} className="mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium">Studio</p>
              <p className="text-sm text-stone2 mt-1">1420 W Fulton St, Chicago, IL 60607</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Clock size={18} strokeWidth={1.5} className="mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium">Support Hours</p>
              <p className="text-sm text-stone2 mt-1">Mon–Fri, 9am–6pm CT</p>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
