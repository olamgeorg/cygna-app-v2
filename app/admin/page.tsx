"use client";
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Users, Package, CheckCircle } from 'lucide-react';

export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'orders' | 'users'>('orders');
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || user.email !== 'admin@cygna.com') {
        router.push('/');
        return;
      }
      setUser(user);
      fetchData();
    };
    checkAdmin();
  }, [router]);

  const fetchData = async () => {
    const { data: ordersData } = await supabase.from('orders').select('*, profiles(full_name, email)').order('created_at', { ascending: false });
    setOrders(ordersData || []);
    const { data: usersData } = await supabase.from('profiles').select('*');
    setProfiles(usersData || []);
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    await supabase.from('orders').update({ status }).eq('id', orderId);
    fetchData();
  };

  if (!user) return <div className="py-24 text-center text-gold">Verifying admin access...</div>;

  return (
    <div className="py-12 bg-navy min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-white mb-8">Admin Dashboard</h1>
        <div className="flex gap-4 mb-8 border-b border-gray-700">
          <button onClick={() => setActiveTab('orders')} className={`flex items-center gap-2 px-6 py-3 font-semibold transition-colors ${activeTab === 'orders' ? 'text-gold border-b-2 border-gold' : 'text-gray-400 hover:text-white'}`}><Package size={20} /> Orders</button>
          <button onClick={() => setActiveTab('users')} className={`flex items-center gap-2 px-6 py-3 font-semibold transition-colors ${activeTab === 'users' ? 'text-gold border-b-2 border-gold' : 'text-gray-400 hover:text-white'}`}><Users size={20} /> Users</button>
        </div>
        {activeTab === 'orders' && (
          <div className="bg-navy-light rounded-xl border border-gold/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-navy">
                  <tr>
                    <th className="p-4 text-gray-400 font-medium">Tracking ID</th>
                    <th className="p-4 text-gray-400 font-medium">Customer</th>
                    <th className="p-4 text-gray-400 font-medium">Service</th>
                    <th className="p-4 text-gray-400 font-medium">Status</th>
                    <th className="p-4 text-gray-400 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-gray-300 divide-y divide-gray-800">
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td className="p-4 font-mono text-sm">{order.tracking_id}</td>
                      <td className="p-4"><div className="text-white">{order.profiles?.full_name}</div><div className="text-gray-500 text-sm">{order.profiles?.email}</div></td>
                      <td className="p-4">{order.service_type}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${order.status === 'Completed' ? 'bg-green-900 text-green-300' : order.status === 'Pending' ? 'bg-yellow-900 text-yellow-300' : 'bg-blue-900 text-blue-300'}`}>{order.status}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button onClick={() => updateOrderStatus(order.id, 'In Progress')} className="p-2 bg-blue-900/50 text-blue-300 rounded hover:bg-blue-900" title="Mark In Progress"><Package size={16} /></button>
                          <button onClick={() => updateOrderStatus(order.id, 'Completed')} className="p-2 bg-green-900/50 text-green-300 rounded hover:bg-green-900" title="Mark Completed"><CheckCircle size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {activeTab === 'users' && (
          <div className="bg-navy-light rounded-xl border border-gold/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-navy">
                  <tr>
                    <th className="p-4 text-gray-400 font-medium">Name</th>
                    <th className="p-4 text-gray-400 font-medium">Email</th>
                    <th className="p-4 text-gray-400 font-medium">Phone</th>
                    <th className="p-4 text-gray-400 font-medium">Joined</th>
                  </tr>
                </thead>
                <tbody className="text-gray-300 divide-y divide-gray-800">
                  {profiles.map((u) => (
                    <tr key={u.id}>
                      <td className="p-4 text-white">{u.full_name}</td>
                      <td className="p-4">{u.email}</td>
                      <td className="p-4">{u.phone || 'N/A'}</td>
                      <td className="p-4 text-sm">{new Date(u.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}