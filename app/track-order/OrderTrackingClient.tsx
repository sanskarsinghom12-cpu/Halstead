'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import { Check, Package, Truck, Home, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

const STEPS = [
  { key: 'placed', label: 'Order Placed', icon: Check, date: 'Jul 8' },
  { key: 'processed', label: 'Processed', icon: Package, date: 'Jul 9' },
  { key: 'shipped', label: 'Shipped', icon: Truck, date: 'Jul 10' },
  { key: 'delivered', label: 'Delivered', icon: Home, date: 'Estimated Jul 13' },
];

export default function OrderTrackingClient() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [orderNumber, setOrderNumber] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const form = new FormData(e.target as HTMLFormElement);
    const order = String(form.get('order') || '');
    const email = String(form.get('email') || '');
    if (!/^HS-\d{4,}$/i.test(order)) {
      setError('Enter a valid order number, e.g. HS-10482.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setOrderNumber(order.toUpperCase());
    setSubmitted(true);
  };

  return (
    <div className="container max-w-content py-16 md:py-24">
      <div className="max-w-xl mb-14">
        <p className="eyebrow mb-3">Order Status</p>
        <h1 className="font-display text-display-2">Track Your Order</h1>
        <p className="text-stone2 mt-4 leading-relaxed">
          Enter your order number (found in your confirmation email) and the email address you used at
          checkout.
        </p>
      </div>

      {!submitted ? (
        <form onSubmit={onSubmit} noValidate className="max-w-md space-y-6">
          <div>
            <label htmlFor="order" className="text-xs uppercase tracking-widest2 font-mono">
              Order Number
            </label>
            <input
              id="order"
              name="order"
              type="text"
              placeholder="HS-10482"
              className="w-full bg-transparent border-b border-line dark:border-lineDark py-2.5 mt-2 outline-none focus:border-ink dark:focus:border-paper transition-colors font-mono"
            />
          </div>
          <div>
            <label htmlFor="email" className="text-xs uppercase tracking-widest2 font-mono">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="w-full bg-transparent border-b border-line dark:border-lineDark py-2.5 mt-2 outline-none focus:border-ink dark:focus:border-paper transition-colors"
            />
          </div>
          {error && <p className="text-xs text-rust">{error}</p>}
          <button type="submit" className="btn-primary w-full sm:w-auto">
            Track Order
          </button>
        </form>
      ) : (
        <div className="max-w-2xl">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-10 pb-6 hairline">
            <div>
              <p className="text-sm text-stone2">Order</p>
              <p className="font-mono text-lg">{orderNumber}</p>
            </div>
            <div className="flex items-center gap-2 text-moss dark:text-mossLight text-sm">
              <Truck size={16} /> In Transit
            </div>
          </div>

          <div className="flex items-start justify-between relative mb-14">
            <div className="absolute top-4 left-0 right-0 h-[2px] bg-line dark:bg-lineDark" />
            <div className="absolute top-4 left-0 w-2/3 h-[2px] bg-moss dark:bg-mossLight" />
            {STEPS.map((step, i) => {
              const done = i <= 2;
              const Icon = step.icon;
              return (
                <div key={step.key} className="relative flex flex-col items-center gap-3 z-10 w-1/4 text-center">
                  <div
                    className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center border-2',
                      done
                        ? 'bg-moss border-moss text-paper dark:bg-mossLight dark:border-mossLight'
                        : 'bg-paper dark:bg-ink border-line dark:border-lineDark text-stone2'
                    )}
                  >
                    <Icon size={14} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-xs font-medium">{step.label}</p>
                    <p className="text-[11px] text-stone2 font-mono mt-0.5">{step.date}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid sm:grid-cols-[100px_1fr] gap-5 p-5 border border-line dark:border-lineDark">
            <div className="relative w-full aspect-square bg-stone/10">
              <Image
                src="https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?q=80&w=300&auto=format&fit=crop"
                alt="Heavyweight Fleece Hoodie"
                fill
                sizes="100px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm">Heavyweight Fleece Hoodie — Ink Black / L</p>
              <div className="flex items-center gap-2 text-xs text-stone2 mt-2">
                <MapPin size={13} /> Carrier scan: Chicago, IL Distribution Center
              </div>
              <p className="text-xs text-stone2 mt-1">Estimated delivery: July 13, 2026</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
