import Link from 'next/link';
import { ArrowRight, Truck, Shield, BarChart } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative bg-navy py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/10 via-navy to-navy"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">Elevating Business Through <span className="text-gold">Innovation</span></h1>
          <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">CYGNA provides world-class technology, logistics, and business solutions tailored for the modern Nigerian enterprise.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/services" className="bg-gold text-navy px-8 py-4 rounded-md font-bold text-lg hover:bg-gold-light transition-all flex items-center justify-center gap-2">Explore Services <ArrowRight size={20} /></Link>
            <Link href="/contact" className="border-2 border-gold text-gold px-8 py-4 rounded-md font-bold text-lg hover:bg-gold/10 transition-all">Contact Us</Link>
          </div>
        </div>
      </section>
      <section className="bg-navy-light py-16 border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div><div className="text-4xl font-bold text-gold mb-2">500+</div><div className="text-gray-400">Clients Served</div></div>
            <div><div className="text-4xl font-bold text-gold mb-2">98%</div><div className="text-gray-400">Satisfaction Rate</div></div>
            <div><div className="text-4xl font-bold text-gold mb-2">24/7</div><div className="text-gray-400">Support Available</div></div>
            <div><div className="text-4xl font-bold text-gold mb-2">10+</div><div className="text-gray-400">Years Experience</div></div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Core Solutions</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Comprehensive services designed to scale your business operations efficiently.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-navy-light p-8 rounded-xl border border-gold/10 hover:border-gold/30 transition-all group">
              <Truck className="text-gold mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Logistics & Supply Chain</h3>
              <p className="text-gray-400 mb-6">End-to-end logistics solutions ensuring your goods move seamlessly across Nigeria and beyond.</p>
              <Link href="/services" className="text-gold font-semibold flex items-center gap-2 hover:gap-3 transition-all">Learn More <ArrowRight size={16} /></Link>
            </div>
            <div className="bg-navy-light p-8 rounded-xl border border-gold/10 hover:border-gold/30 transition-all group">
              <BarChart className="text-gold mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Business Consulting</h3>
              <p className="text-gray-400 mb-6">Strategic advisory services to optimize your operations, reduce costs, and maximize revenue.</p>
              <Link href="/services" className="text-gold font-semibold flex items-center gap-2 hover:gap-3 transition-all">Learn More <ArrowRight size={16} /></Link>
            </div>
            <div className="bg-navy-light p-8 rounded-xl border border-gold/10 hover:border-gold/30 transition-all group">
              <Shield className="text-gold mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Technology Solutions</h3>
              <p className="text-gray-400 mb-6">Custom software development, IT infrastructure, and digital transformation services.</p>
              <Link href="/services" className="text-gold font-semibold flex items-center gap-2 hover:gap-3 transition-all">Learn More <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Scale Your Business?</h2>
          <p className="text-gray-300 mb-10 text-lg">Partner with CYGNA today and experience the future of business solutions.</p>
          <Link href="/contact" className="bg-gold text-navy px-10 py-4 rounded-md font-bold text-lg hover:bg-gold-light transition-all inline-block">Get Started Today</Link>
        </div>
      </section>
    </div>
  );
}