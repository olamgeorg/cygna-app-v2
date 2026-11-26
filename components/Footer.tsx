import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-gold/20 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Image src="/logo.svg" alt="CYGNA Logo" width={40} height={40} />
              <span className="text-xl font-bold text-white tracking-wider">CYGNA</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">A modern Nigerian technology, logistics and business solutions company. Delivering excellence and innovation across all our services.</p>
            <p className="text-gold text-sm font-semibold">RC: RN-7330034</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-400 hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-gold transition-colors">Services</Link></li>
              <li><Link href="/products" className="text-gray-400 hover:text-gold transition-colors">Products</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="text-gray-400 hover:text-gold transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-gray-400 hover:text-gold transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">Copyright 2026 CYGNA. RC: RN-7330034. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}