"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/products', label: 'Products' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="bg-navy border-b border-gold/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <Image src="/logo.svg" alt="CYGNA Logo" width={50} height={50} />
              <span className="text-2xl font-bold text-white tracking-wider">CYGNA</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-gray-300 hover:text-gold transition-colors duration-200 font-medium">{link.label}</Link>
            ))}
            {user ? (
              <>
                <Link href="/dashboard" className="text-gray-300 hover:text-gold transition-colors duration-200 font-medium">Dashboard</Link>
                {user.email === 'admin@cygna.com' && (
                  <Link href="/admin" className="text-gold hover:text-gold-light transition-colors duration-200 font-medium">Admin</Link>
                )}
                <button onClick={handleLogout} className="bg-gold text-navy px-4 py-2 rounded-md font-semibold hover:bg-gold-light transition-colors">Logout</button>
              </>
            ) : (
              <Link href="/auth" className="bg-gold text-navy px-4 py-2 rounded-md font-semibold hover:bg-gold-light transition-colors">Login</Link>
            )}
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white">{isOpen ? <X size={28} /> : <Menu size={28} />}</button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-navy-light border-t border-gold/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="block px-3 py-2 text-gray-300 hover:text-gold hover:bg-navy rounded-md" onClick={() => setIsOpen(false)}>{link.label}</Link>
            ))}
            {user ? (
              <>
                <Link href="/dashboard" className="block px-3 py-2 text-gray-300 hover:text-gold hover:bg-navy rounded-md" onClick={() => setIsOpen(false)}>Dashboard</Link>
                <button onClick={() => { handleLogout(); setIsOpen(false); }} className="block w-full text-left px-3 py-2 text-gold hover:bg-navy rounded-md font-semibold">Logout</button>
              </>
            ) : (
              <Link href="/auth" className="block px-3 py-2 text-gold hover:bg-navy rounded-md font-semibold" onClick={() => setIsOpen(false)}>Login</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}