"use client";
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Plus, Package } from 'lucide-react';

export default function OrdersPage() {
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ service_type: '', description: '', pickup_address: '', delivery_address: '' });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/auth'); return; }
      setUser(user);
      fetchOrders(user.id);
    };
    checkUser();
  }, [router]);

  const fetchOrders = async (userId: string) => {
    const { data } = await supabase.from('orders').select('*').eq('user_id', userId).order('created_at', { ascending: false });
    setOrders(data || []);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const trackingId = 'CYG-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    const { error } = await supabase.from('orders').insert({
      user_id: user.id, tracking_id: trackingId, service_type: formData.service_type,
      description: formData.description, pickup_address: formData.pickup_address,
      delivery_address: formData.delivery_address, status: 'Pending'
    });
    if (!error) {
      setShowForm(false);
      setFormData({ service_type: '', description: '', pickup_address: '', delivery_address: '' });
      fetchOrders(user.id);
    }
    setLoading(false);
  };

  if (!user) return <div className="py-24 text-center text-gold">Loading...</div>;

  return (
    <div className="py-12 bg-navy min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">My Orders</h1>
          <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 bg-gold text-navy px-4 py-2 rounded-md font-semibold hover:bg-gold-light transition-colors"><Plus size={20} /> New Order</button>
        </div>
        {showForm && (
          <div className="bg-navy-light p-6 rounded-xl border border-gold/20 mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Create New Order</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <select required className="bg-navy border border-gray-700 text-white px-4 py-3 rounded-md focus:outline-none focus:border-gold" value={formData.service_type} onChange={e => setFormData({...formData, service_type: e.target.value})}>
                  <option value="">Select Service Type</option>
                  <option value="Logistics">Logistics & Delivery</option>
                  <option value="Technology">Technology Solutions</option>
                  <option value="Consulting">Business Consulting</option>
                  <option value="Procurement">Procurement</option>
                </select>
                <input type="text" placeholder="Pickup Address" required className="bg-navy border border-gray-700 text-white px-4 py-3 rounded-md focus:outline-none focus:border-gold" value={formData.pickup_address} onChange={e => setFormData({...formData, pickup_address: e.target.value})} />
              </div>
              <input type="text" placeholder="Delivery Address / Project Location" required className="w-full bg-navy border border-gray-700 text-white px-4 py-3 rounded-md focus:outline-none focus:border-gold" value={formData.delivery_address} onChange={e => setFormData({...formData, delivery_address: e.target.value})} />
              <textarea placeholder="Order Description" rows={4} required className="w-full bg-navy border border-gray-700 text-white px-4 py-3 rounded-md focus:outline-none focus:border-gold" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              <div className="flex gap-4">
                <button type="submit" disabled={loading} className="bg-gold text-navy px-6 py-3 rounded-md font-semibold hover:bg-gold-light transition-colors disabled:opacity-50">{loading ? 'Creating...' : 'Submit Order'}</button>
                <button type="button" onClick={() => setShowForm(false)} className="border border-gray-600 text-gray-300 px-6 py-3 rounded-md hover:bg-gray-800 transition-colors">Cancel</button>
              </div>
            </form>
          </div>
        )}
        <div className="space-y-4">
          {orders.length > 0 ? orders.map((order) => (
            <div key={order.id} className="bg-navy-light p-6 rounded-xl border border-gold/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold/10 rounded-lg text-gold"><Package size={24} /></div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-white font-bold">{order.service_type}</h3>
                    <span className="text-xs font-mono text-gray-500">{order.tracking_id}</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">{order.description}</p>
                  <div className="flex gap-4 text-sm text-gray-500">
                    <span>From: {order.pickup_address}</span>
                    <span>To: {order.delivery_address}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.status === 'Completed' ? 'bg-green-900 text-green-300' : order.status === 'Pending' ? 'bg-yellow-900 text-yellow-300' : 'bg-blue-900 text-blue-300'}`}>{order.status}</span>
                <span className="text-gray-500 text-xs">{new Date(order.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          )) : <div className="text-center py-12 bg-navy-light rounded-xl border border-gold/10"><p className="text-gray-400">No orders found. Create your first order above.</p></div>}
        </div>
      </div>
    </div>
  );
}