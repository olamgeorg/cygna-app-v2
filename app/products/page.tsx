"use client";
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { Search, Filter } from 'lucide-react';

interface Product { id: string; name: string; category: string; price: number; description: string; in_stock: boolean; }

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const supabase = createClient();
      const { data } = await supabase.from('products').select('*');
      if (data) { setProducts(data); setFilteredProducts(data); }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = products;
    if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'All') result = result.filter(p => p.category === category);
    setFilteredProducts(result);
  }, [search, category, products]);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  if (loading) return <div className="py-24 text-center text-gold">Loading products...</div>;

  return (
    <div className="py-24 bg-navy min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Product Catalogue</h1>
          <p className="text-xl text-gray-300">Quality equipment and technology solutions for your business.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-4 mb-8 bg-navy-light p-4 rounded-xl border border-gold/10">
          <div className="flex-grow relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input type="text" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-navy border border-gray-700 text-white pl-10 pr-4 py-3 rounded-md focus:outline-none focus:border-gold" />
          </div>
          <div className="relative min-w-[200px]">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-navy border border-gray-700 text-white pl-10 pr-4 py-3 rounded-md focus:outline-none focus:border-gold appearance-none">
              {categories.map(cat => (<option key={cat} value={cat}>{cat}</option>))}
            </select>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.length > 0 ? filteredProducts.map((product) => (
            <div key={product.id} className="bg-navy-light rounded-xl border border-gold/10 overflow-hidden hover:border-gold/30 transition-all">
              <div className="h-48 bg-gray-800 flex items-center justify-center"><span className="text-gray-500 text-4xl font-bold">{product.name.charAt(0)}</span></div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold text-gold uppercase tracking-wider">{product.category}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${product.in_stock ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>{product.in_stock ? 'In Stock' : 'Out of Stock'}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-gold">₦{product.price.toLocaleString()}</span>
                  <button className="bg-gold text-navy px-4 py-2 rounded-md font-semibold hover:bg-gold-light transition-colors text-sm">View Details</button>
                </div>
              </div>
            </div>
          )) : <div className="col-span-full text-center py-12 text-gray-400">No products found matching your criteria.</div>}
        </div>
      </div>
    </div>
  );
}