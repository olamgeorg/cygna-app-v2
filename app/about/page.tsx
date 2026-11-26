import { Target, Eye, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="py-24 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">About CYGNA</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">Founded with a vision to redefine business solutions in Nigeria, CYGNA combines technological innovation with operational excellence.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          <div className="bg-navy-light p-8 rounded-xl border border-gold/10 text-center">
            <Target className="text-gold mx-auto mb-6" size={48} />
            <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-gray-400">To empower Nigerian businesses with cutting-edge technology, seamless logistics, and strategic consulting that drives sustainable growth.</p>
          </div>
          <div className="bg-navy-light p-8 rounded-xl border border-gold/10 text-center">
            <Eye className="text-gold mx-auto mb-6" size={48} />
            <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
            <p className="text-gray-400">To be the foremost integrated business solutions provider in Africa, recognized for reliability, innovation, and excellence.</p>
          </div>
          <div className="bg-navy-light p-8 rounded-xl border border-gold/10 text-center">
            <Heart className="text-gold mx-auto mb-6" size={48} />
            <h3 className="text-2xl font-bold text-white mb-4">Our Values</h3>
            <p className="text-gray-400">Integrity, Innovation, Customer-Centricity, and Excellence form the bedrock of every service we deliver.</p>
          </div>
        </div>
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Journey</h2>
          <div className="space-y-8 max-w-3xl mx-auto">
            <div className="flex gap-6">
              <div className="flex flex-col items-center"><div className="w-4 h-4 bg-gold rounded-full"></div><div className="w-0.5 flex-grow bg-gold/30"></div></div>
              <div className="pb-8"><h3 className="text-xl font-bold text-gold mb-2">2016</h3><p className="text-gray-300">CYGNA was founded in Lagos, Nigeria, starting as a boutique logistics consultancy.</p></div>
            </div>
            <div className="flex gap-6">
              <div className="flex flex-col items-center"><div className="w-4 h-4 bg-gold rounded-full"></div><div className="w-0.5 flex-grow bg-gold/30"></div></div>
              <div className="pb-8"><h3 className="text-xl font-bold text-gold mb-2">2020</h3><p className="text-gray-300">Expanded operations to include comprehensive technology solutions and business consulting.</p></div>
            </div>
            <div className="flex gap-6">
              <div className="flex flex-col items-center"><div className="w-4 h-4 bg-gold rounded-full"></div></div>
              <div><h3 className="text-xl font-bold text-gold mb-2">2026</h3><p className="text-gray-300">Recognized as a top-tier integrated solutions provider, serving over 500 enterprise clients across Africa.</p></div>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white text-center mb-12">Leadership Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {['Adebayo Ogunlesi', 'Chioma Okonkwo', 'Ibrahim Musa'].map((name, i) => (
              <div key={i} className="bg-navy-light p-6 rounded-xl border border-gold/10 text-center">
                <div className="w-24 h-24 bg-gold/20 rounded-full mx-auto mb-4 flex items-center justify-center text-gold text-2xl font-bold">{name.split(' ').map(n => n[0]).join('')}</div>
                <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
                <p className="text-gold text-sm mb-3">{i === 0 ? 'Chief Executive Officer' : i === 1 ? 'Chief Technology Officer' : 'Head of Operations'}</p>
                <p className="text-gray-400 text-sm">Over 15 years of experience driving business transformation in the African market.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}