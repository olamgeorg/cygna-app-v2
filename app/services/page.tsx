import Link from 'next/link';
import { Truck, Code, BarChart, Headphones, ShieldCheck, Package } from 'lucide-react';

const services = [
  { icon: <Truck size={40} />, title: "Logistics & Supply Chain", description: "End-to-end freight forwarding, warehousing, and last-mile delivery solutions tailored for Nigerian businesses.", price: "Custom Quote", features: ["Real-time Tracking", "Warehousing", "Fleet Management", "Customs Clearance"] },
  { icon: <Code size={40} />, title: "Technology Solutions", description: "Custom software development, cloud infrastructure, and digital transformation services to modernize your operations.", price: "From ₦500,000", features: ["Web & Mobile Apps", "Cloud Migration", "Cybersecurity", "IT Support"] },
  { icon: <BarChart size={40} />, title: "Business Consulting", description: "Strategic advisory to optimize operations, improve financial performance, and scale your enterprise.", price: "From ₦300,000", features: ["Market Research", "Process Optimization", "Financial Advisory", "Risk Management"] },
  { icon: <ShieldCheck size={40} />, title: "Corporate Security", description: "Integrated physical and digital security solutions to protect your assets, data, and personnel.", price: "Custom Quote", features: ["CCTV Installation", "Cybersecurity Audits", "Access Control", "24/7 Monitoring"] },
  { icon: <Package size={40} />, title: "Procurement Services", description: "Sourcing and supply of high-quality industrial, technological, and office equipment at competitive rates.", price: "Variable", features: ["Vendor Management", "Quality Assurance", "Bulk Discounts", "Timely Delivery"] },
  { icon: <Headphones size={40} />, title: "Managed IT Services", description: "Comprehensive IT support and infrastructure management, allowing you to focus on your core business.", price: "From ₦150,000/mo", features: ["Helpdesk Support", "Network Management", "Data Backup", "System Maintenance"] }
];

export default function ServicesPage() {
  return (
    <div className="py-24 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">Comprehensive, scalable solutions designed to meet the unique challenges of the modern Nigerian business landscape.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-navy-light p-8 rounded-xl border border-gold/10 hover:border-gold/30 transition-all flex flex-col">
              <div className="text-gold mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-6 flex-grow">{service.description}</p>
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-300 text-sm"><span className="w-1.5 h-1.5 bg-gold rounded-full mr-3"></span>{feature}</li>
                ))}
              </ul>
              <div className="mt-auto">
                <div className="text-gold font-bold text-lg mb-4">{service.price}</div>
                <Link href="/contact" className="block w-full text-center bg-gold/10 text-gold border border-gold py-3 rounded-md font-semibold hover:bg-gold hover:text-navy transition-all">Request Booking</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}