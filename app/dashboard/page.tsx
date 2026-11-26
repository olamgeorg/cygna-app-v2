"use client";
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { User, Package, Clock, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/auth'); return; }
      setUser(user);
      const { data: profileData } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      setProfile(profileData);
      const { data: ordersData } = await supabase.from('orders').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
      setOrders(ordersData || []);
    };
    fetchData();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  if (!user) return <div className="py-24 text-center text-gold">Loading...</div>;

  return (
    <div className="py-12 bg-navy min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <button onClick={handleLogout} className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors"><LogOut size={20} /> Logout</button>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-navy-light p-6 rounded-xl border border-gold/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-gold/10 rounded-lg text-gold"><User size={24} /></div>
              <div><p className="text-gray-400 text-sm">Welcome back,</p><p className="text-white font-bold text-lg">{profile?.full_name || 'User'}</p></div>
            </div>
            <p className="text-gray-500 text-sm">{profile?.email}</p>
          </div>
          <div className="bg-navy-light p-6 rounded-xl border border-gold/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-gold/10 rounded-lg text-gold"><Package size={24} /></div>
              <div><p className="text-gray-400 text-sm">Total Orders</p><p className="text-white font-bold text-2xl">{orders.length}</p></div>
            </div>
            <Link href="/orders" className="text-gold text-sm hover:underline">View all orders</Link>
          </div>
          <div className="bg-navy-light p-6 rounded-xl border border-gold/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-gold/10 rounded-lg text-gold"><Clock size={24} /></div>
              <div><p className="text-gray-400 text-sm">Recent Activity</p><p className="text-white font-bold text-lg">{orders.length > 0 ? 'Order Updated' : 'No recent activity'}</p></div>
            </div>
            <p className="text-gray-500 text-sm">{orders.length > 0 ? new Date(orders[0].created_at).toLocaleDateString() : 'N/A'}</p>
          </div>
        </div>
        <div className="bg-navy-light rounded-xl border border-gold/10 p-6">
          <h2 className="text-xl font-bold text-white mb-6">Recent Orders</h2>
          {orders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead><tr className="border-b border-gray-700">
                  <th className="pb-3 text-gray-400 font-medium">Order ID</th>
                  <th className="pb-3 text-gray-400 font-medium">Service</th>
                  <th className="pb-3 text-gray-400 font-medium">Status</th>
                  <th className="pb-3 text-gray-400 font-medium">Date</th>
                </tr></thead>
                <tbody className="text-gray-300">
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id} className="border-b border-gray-800">
                      <td className="py-4 font-mono text-sm">{order.tracking_id}</td>
                      <td className="py-4">{order.service_type}</td>
                      <td className="py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${order.status === 'Completed' ? 'bg-green-900 text-green-300' : order.status === 'Pending' ? 'bg-yellow-900 text-yellow-300' : 'bg-blue-900 text-blue-300'}`}>{order.status}</span>
                      </td>
                      <td className="py-4 text-sm">{new Date(order.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="text-gray-400 text-center py-8">No orders yet. <Link href="/orders" className="text-gold hover:underline">Create your first order</Link></p>}
        </div>
      </div>
    </div>
  );
}