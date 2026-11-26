"use client";
import { useState } from 'react';
import { createClient } from '@/lib/supabase';
import { Search, MapPin, Clock } from 'lucide-react';

export default function TrackingPage() {
  const [trackingId, setTrackingId] = useState('');
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const supabase = createClient();

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setOrder(null);
    const { data, error } = await supabase.from('orders').select('*').eq('tracking_id', trackingId.toUpperCase()).single();
    if (error || !data) {
      setError('Order not found. Please check your tracking ID.');
    } else {
      setOrder(data);
    }
    setLoading(false);
  };

  const getStatusStep = (status: string) => {
    if (status === 'Completed') return 3;
    if (status === 'In Progress') return 2;
    return 1;
  };

  return (
    <div className="py-24 bg-navy min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Track Your Order</h1>
          <p className="text-gray-400">Enter your tracking ID to see the real-time status of your shipment or service request.</p>
        </div>
        <form onSubmit={handleTrack} className="flex gap-4 mb-8">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input type="text" placeholder="Enter Tracking ID (e.g., CYG-XXXXXX)" value={trackingId} onChange={(e) => setTrackingId(e.target.value)} className="w-full bg-navy-light border border-gray-700 text-white pl-12 pr-4 py-4 rounded-xl focus:outline-none focus:border-gold text-lg uppercase" />
          </div>
          <button type="submit" disabled={loading} className="bg-gold text-navy px-8 py-4 rounded-xl font-bold text-lg hover:bg-gold-light transition-colors disabled:opacity-50">{loading ? 'Tracking...' : 'Track'}</button>
        </form>
        {error && <div className="bg-red-900/30 border border-red-500/50 text-red-200 px-6 py-4 rounded-xl text-center">{error}</div>}
        {order && (
          <div className="bg-navy-light p-8 rounded-2xl border border-gold/20">
            <div className="flex justify-between items-start mb-8 pb-6 border-b border-gray-700">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">{order.service_type}</h2>
                <p className="text-gold font-mono text-lg">{order.tracking_id}</p>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-bold ${order.status === 'Completed' ? 'bg-green-900 text-green-300' : order.status === 'Pending' ? 'bg-yellow-900 text-yellow-300' : 'bg-blue-900 text-blue-300'}`}>{order.status}</span>
            </div>
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-gold/10 rounded-lg text-gold mt-1"><MapPin size={20} /></div>
                <div><p className="text-gray-400 text-sm">Pickup / Origin</p><p className="text-white font-medium">{order.pickup_address}</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-gold/10 rounded-lg text-gold mt-1"><MapPin size={20} /></div>
                <div><p className="text-gray-400 text-sm">Delivery / Destination</p><p className="text-white font-medium">{order.delivery_address}</p></div>
              </div>
            </div>
            <div className="bg-navy p-6 rounded-xl">
              <h3 className="text-white font-bold mb-6 flex items-center gap-2"><Clock size={20} className="text-gold"/> Order Timeline</h3>
              <div className="space-y-6 relative before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-700">
                <div className="relative pl-8">
                  <div className={`absolute left-0 w-5 h-5 rounded-full border-2 ${getStatusStep(order.status) >= 1 ? 'bg-gold border-gold' : 'bg-navy border-gray-600'}`}></div>
                  <p className="text-white font-medium">Order Placed</p>
                  <p className="text-gray-500 text-sm">{new Date(order.created_at).toLocaleString()}</p>
                </div>
                <div className="relative pl-8">
                  <div className={`absolute left-0 w-5 h-5 rounded-full border-2 ${getStatusStep(order.status) >= 2 ? 'bg-gold border-gold' : 'bg-navy border-gray-600'}`}></div>
                  <p className="text-white font-medium">In Progress</p>
                  <p className="text-gray-500 text-sm">Your order is being processed</p>
                </div>
                <div className="relative pl-8">
                  <div className={`absolute left-0 w-5 h-5 rounded-full border-2 ${getStatusStep(order.status) >= 3 ? 'bg-gold border-gold' : 'bg-navy border-gray-600'}`}></div>
                  <p className="text-white font-medium">Completed</p>
                  <p className="text-gray-500 text-sm">Order successfully delivered</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}