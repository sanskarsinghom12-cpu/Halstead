import type { Metadata } from 'next';
import OrderTrackingClient from './OrderTrackingClient';

export const metadata: Metadata = {
  title: 'Track Your Order',
  description: 'Track your HALSTEAD order status, shipping updates, and delivery estimate.',
};

export default function TrackOrderPage() {
  return <OrderTrackingClient />;
}
