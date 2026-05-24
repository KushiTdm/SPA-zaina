import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Flower2, Star, Sparkles, Droplet, Eye } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const soins = [
  {
    icon: Droplet,
    category: 'Hammam',
    name: 'Hammam Traditionnel',
    duration: '60 min',
    price: '65€',
    description: 'Gommage au kessa, application du savon noir beldi et rinçage traditionnel. Un rituel ancestral purificateur et ressourçant.',
    image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Sparkles,
    category: 'Hammam',
    name: 'Rituel Royal Marocain',
    duration: '90 min',
    price: '95€',
    description: "Hammam complet + enveloppement à l'argile ghassoul + massage relaxant à l'huile d'argan. Le summum du bien-être.",
    image: 'https://images.pexels.com/photos/3985320/pexels-photo-3985320.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Flower2,
    category: 'Hammam',
    name: 'Gommage Aromatique',
    duration: '45 min',
    price: '50€',
    description: 'Exfoliation corps au gant kessa et savon beldi aux huiles essentielles de rose, jasmin et eucalyptus.',
    image: 'https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Heart,
    category: 'Massage',
    name: 'Massage Oriental',
    duration: '75 min',
    price: '90€',
    description: "Massage relaxant à l'huile d'argan pure, intégrant les techniques de pétrissage et effleurage des masseurs orientaux.",
    image: 'https://images.pexels.com/photos/3760607/pexels-photo-3760607.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Sparkles,
    category: 'Massage',
    name: 'Massage aux Pierres Chaudes',
    duration: '90 min',
    price: '110€',
    description: "Pierres volcaniques chaudes et huiles précieuses d'orient pour une relaxation musculaire profonde et durable.",
    image: 'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Flower2,
    category: 'Massage',
    name: 'Massage Dos & Nuque',
    duration: '30 min',
    price: '45€',
    description: 'Massage ciblé dos, nuque et épaules pour libérer les tensions du quotidien en un minimum de temps.',
    image: 'https://images.pexels.com/photos/3985321/pexels-photo-3985321.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Heart,
    category: 'Visage',
    name: 'Soin à l\'Argan',
    duration: '60 min',
    price: '75€',
    description: "Rituel visage à l'huile d'argan du Maroc : nettoyage, gommage doux, masque nourrissant et massage drainage.",
    image: 'https://images.pexels.com/photos/3997986/pexels-photo-3997986.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Sparkles,
    category: 'Visage',
    name: 'Soin à la Rose du Maroc',
    duration: '75 min',
    price: '90€',
    description: "Soin éclat et hydratation intense à l'eau de rose de Damas et à l'extrait de rose musquée du Maroc.",
    image: 'https://images.pexels.com/photos/3985322/pexels-photo-3985322.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Droplet,
    category: 'Visage',
    name: 'Masque Ghassoul',
    duration: '45 min',
    price: '55€',
    description: "Masque à l'argile ghassoul du Maroc : purifie en profondeur, resserre les pores et unifie le teint naturellement.",
    image: 'https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Eye,
    category: 'Regard',
    name: 'Rehaussement de Cils',
    duration: '60 min',
    price: '70€',
    description: 'Technique de lifting des cils pour un regard ouvert et lumineux naturellement, sans mascara.',
    image: 'https://images.pexels.com/photos/3997385/pexels-photo-3997385.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Star,
    category: 'Regard',
    name: 'Épilation Sourcils au Fil',
    duration: '20 min',
    price: '15€',
    description: 'Technique orientale traditionnelle au fil pour des sourcils parfaitement dessinés et un regard sublimé.',
    image: 'https://images.pexels.com/photos/5128069/pexels-photo-5128069.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Sparkles,
    category: 'Forfaits',
    name: 'Journée Orientale',
    duration: '4h',
    price: '230€',
    description: "Rituel Hammam + Massage Oriental + Soin du Visage à l'Argan + Thé à la menthe offert. L'expérience ultime.",
    image: 'https://images.pexels.com/photos/3985327/pexels-photo-3985327.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

const categories = ['Hammam', 'Massage', 'Visage', 'Regard', 'Forfaits'];

export default function Soins() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.from('.page-title', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.soin-card').forEach((card: any, index) => {
        gsap.from(card, {
          opacity: 0,
          y: 60,
          duration: 0.8,
          delay: index * 0.08,
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      {/* ── EN-TÊTE ── */}
      <div className="bg-deep-900 pt-36 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
          backgroundImage: 'radial-gradient(circle at 20% 80%, #c4953a 0%, transparent 50%)',
        }} />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-10 bg-gold-700/40" />
            <span className="text-gold-500 text-sm">✦</span>
            <div className="h-px w-10 bg-gold-700/40" />
          </div>
          <p className="text-[10px] tracking-[0.55em] text-gold-500 uppercase mb-4 font-light">Nos rituels</p>
          <h1 className="page-title playfair text-5xl md:text-6xl font-light text-cream mb-4 tracking-wide">
            Nos Soins
          </h1>
          <p className="text-sm text-deep-200 font-light max-w-xl mx-auto leading-relaxed">
            Des rituels orientaux authentiques, conçus pour révéler votre beauté naturelle et vous transporter au cœur de l'orient.
          </p>
        </div>
      </div>

      {/* ── GRILLE DES SOINS ── */}
      <div className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          {categories.map((cat) => {
            const filtered = soins.filter((s) => s.category === cat);
            return (
              <div key={cat} className="mb-20">
                <div className="flex items-center gap-4 mb-10">
                  <div className="h-px flex-1 bg-deep-100" />
                  <h2 className="playfair text-2xl font-light text-deep-900 tracking-[0.1em] px-4">{cat}</h2>
                  <div className="h-px flex-1 bg-deep-100" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filtered.map((soin, index) => (
                    <div
                      key={index}
                      className="soin-card group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer border border-deep-50"
                      onClick={() => navigate('/reserver')}
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={soin.image}
                          alt={soin.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                          style={{ transform: 'scale(1)' }}
                          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-deep-950/60 to-transparent" />
                        <div className="absolute top-3 right-3 bg-deep-950/70 backdrop-blur-sm px-3 py-1">
                          <span className="text-[9px] font-light text-gold-400 tracking-[0.2em] uppercase">{soin.category}</span>
                        </div>
                      </div>

                      <div className="p-6">
                        <h3 className="playfair text-xl font-light text-deep-900 mb-2 group-hover:text-gold-600 transition-colors duration-300">
                          {soin.name}
                        </h3>
                        <p className="text-xs text-deep-500 font-light mb-5 leading-relaxed">
                          {soin.description}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-deep-50">
                          <span className="text-xs text-deep-400 font-light tracking-wide">{soin.duration}</span>
                          <span className="playfair text-xl font-light text-gold-500">{soin.price}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* CTA */}
          <div className="mt-8 text-center">
            <div className="bg-deep-900 p-14 relative overflow-hidden">
              <div className="absolute inset-0 opacity-5" style={{
                backgroundImage: 'radial-gradient(circle at 50% 50%, #c4953a 0%, transparent 60%)',
              }} />
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="h-px w-10 bg-gold-700/40" />
                <span className="text-gold-500 text-sm">✦</span>
                <div className="h-px w-10 bg-gold-700/40" />
              </div>
              <h2 className="playfair text-3xl font-light text-cream mb-4 tracking-wide">
                Besoin de conseils ?
              </h2>
              <p className="text-sm text-deep-200 font-light mb-8 max-w-xl mx-auto leading-relaxed">
                Notre équipe est à votre disposition pour vous orienter vers le rituel parfaitement adapté à vos besoins et vos envies.
              </p>
              <button
                onClick={() => navigate('/reserver')}
                className="px-10 py-4 bg-gold-500 text-deep-950 text-[10px] tracking-[0.35em] uppercase font-medium hover:bg-gold-400 transition-all duration-300 shadow-lg hover:scale-105"
              >
                Réserver une consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
