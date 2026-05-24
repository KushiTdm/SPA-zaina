import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Rituel Hammam',
    description: "Un voyage sensoriel authentique : gommage au kessa, savon noir beldi et massage enveloppant aux huiles d'orient.",
    image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Signature',
  },
  {
    title: 'Massage Oriental',
    description: "Détente profonde à l'huile d'argan pure, aux essences de rose et aux épices d'orient pour un lâcher-prise total.",
    image: 'https://images.pexels.com/photos/3760607/pexels-photo-3760607.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Bien-être',
  },
  {
    title: 'Soin du Visage',
    description: "Éclat naturel révélé par les secrets de beauté d'orient : rhassoul, argan, eau de rose et argile précieuse.",
    image: 'https://images.pexels.com/photos/3997986/pexels-photo-3997986.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Beauté',
  },
];

const testimonials = [
  {
    name: 'Amina K.',
    text: "Une expérience hors du temps. L'atmosphère est envoûtante, les soins authentiques. Je me suis sentie transportée. Un vrai rituel de beauté.",
    rating: 5,
  },
  {
    name: 'Nathalie D.',
    text: "Le massage à l'huile d'argan était divin. L'équipe est aux petits soins, le cadre sublime. Mon nouveau lieu de ressourcement.",
    rating: 5,
  },
  {
    name: 'Fatima B.',
    text: "Zaïna Institut, c'est un véritable havre de paix. Le hammam est authentique, les produits de qualité. Je recommande les yeux fermés !",
    rating: 5,
  },
  {
    name: 'Claire M.',
    text: "Une parenthèse magique. Le soin du visage m'a laissé une peau rayonnante pendant des jours. L'accueil chaleureux fait toute la différence.",
    rating: 5,
  },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-ornament', {
        opacity: 0,
        scale: 0.6,
        duration: 1.2,
        ease: 'power3.out',
      });
      gsap.from('.hero-label', {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
      });
      gsap.from('.hero-title', {
        opacity: 0,
        y: 60,
        duration: 1.4,
        delay: 0.5,
        ease: 'power3.out',
      });
      gsap.from('.hero-divider', {
        width: 0,
        duration: 1.2,
        delay: 0.7,
        ease: 'power3.out',
      });
      gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.9,
        ease: 'power3.out',
      });
      gsap.from('.hero-cta', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 1.2,
        ease: 'power3.out',
      });

      if (parallaxRef.current) {
        gsap.to(parallaxRef.current, {
          yPercent: 25,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.utils.toArray('.fade-in-section').forEach((section: any) => {
        gsap.from(section, {
          opacity: 0,
          y: 60,
          duration: 1.2,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            scrub: 1,
          },
        });
      });

      gsap.utils.toArray('.service-card').forEach((card: any, index) => {
        gsap.from(card, {
          opacity: 0,
          y: 60,
          duration: 0.9,
          delay: index * 0.15,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        });
      });

      gsap.utils.toArray('.testimonial').forEach((testimonial: any, index) => {
        gsap.from(testimonial, {
          opacity: 0,
          x: index % 2 === 0 ? -50 : 50,
          duration: 1,
          scrollTrigger: {
            trigger: testimonial,
            start: 'top 80%',
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          ref={parallaxRef}
          className="absolute inset-0 z-0 scale-110"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/3985320/pexels-photo-3985320.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-deep-950/75 via-deep-950/55 to-deep-950/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-deep-950/30 via-transparent to-deep-950/30" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <div className="hero-ornament flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-16 bg-gold-500/50" />
            <span className="text-gold-400 text-xl tracking-[0.5em]">✦</span>
            <div className="h-px w-16 bg-gold-500/50" />
          </div>

          <p className="hero-label text-[10px] tracking-[0.55em] text-gold-400 uppercase mb-5 font-light">
            Institut de beauté &amp; bien-être oriental
          </p>

          <h1 className="hero-title playfair text-8xl md:text-9xl font-light text-cream tracking-[0.12em] mb-0">
            Zaïna
          </h1>

          <div
            className="hero-divider mx-auto h-px bg-gold-500/50 my-6"
            style={{ width: '100px' }}
          />

          <p className="hero-subtitle text-lg md:text-xl font-light text-cream/75 tracking-wider mb-14">
            L'orient au cœur de votre bien-être
          </p>

          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/reserver')}
              className="px-10 py-4 bg-gold-500 text-deep-950 text-[11px] tracking-[0.35em] font-medium uppercase hover:bg-gold-400 transition-all duration-400 shadow-lg shadow-gold-900/30"
            >
              Réserver un soin
            </button>
            <button
              onClick={() => navigate('/soins')}
              className="px-10 py-4 border border-cream/25 text-cream text-[11px] tracking-[0.35em] font-light uppercase hover:border-gold-500/60 hover:text-gold-400 transition-all duration-400"
            >
              Découvrir
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[9px] tracking-[0.4em] text-gold-400/50 uppercase">Défiler</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold-500/40 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── PHILOSOPHIE ── */}
      <section className="fade-in-section py-28 px-6 bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="h-px w-10 bg-gold-400/40" />
            <span className="text-gold-500 text-sm">✦</span>
            <div className="h-px w-10 bg-gold-400/40" />
          </div>

          <p className="text-[10px] tracking-[0.55em] text-gold-600 uppercase mb-5 font-light">
            Notre philosophie
          </p>

          <h2 className="playfair text-4xl md:text-5xl font-light text-deep-900 mb-8 tracking-wide leading-tight">
            Un sanctuaire d'orient
            <br />
            <em className="font-light italic">au cœur de Haubourdin</em>
          </h2>

          <p className="text-base text-deep-600 font-light leading-relaxed max-w-2xl mx-auto">
            Zaïna Institut vous ouvre les portes d'un monde où tradition orientale et bien-être moderne
            s'unissent harmonieusement. Chaque soin est un rituel, chaque moment une invitation au voyage,
            chaque visite une promesse de transformation intérieure.
          </p>

          <div className="mt-14 grid grid-cols-3 gap-8 max-w-xl mx-auto">
            {[
              { number: '5 ★', label: 'Avis clients' },
              { number: '100%', label: 'Produits naturels' },
              { number: '+50', label: 'Rituels & soins' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="playfair text-3xl font-light text-gold-500 mb-1">{stat.number}</p>
                <p className="text-[9px] tracking-widest text-deep-400 uppercase font-light">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOINS SIGNATURE ── */}
      <section className="py-24 px-6 bg-deep-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-10 bg-gold-700/40" />
              <span className="text-gold-500 text-sm">✦</span>
              <div className="h-px w-10 bg-gold-700/40" />
            </div>
            <p className="text-[10px] tracking-[0.55em] text-gold-500 uppercase mb-4 font-light">
              Nos rituels
            </p>
            <h2 className="playfair text-4xl md:text-5xl font-light text-cream tracking-wide">
              Soins Signature
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="service-card group cursor-pointer overflow-hidden"
                onClick={() => navigate('/soins')}
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-950 via-deep-950/40 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="text-[9px] tracking-[0.3em] text-gold-400 uppercase border border-gold-500/40 px-3 py-1.5">
                      {service.tag}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="playfair text-2xl font-light text-cream mb-2 tracking-wide group-hover:text-gold-400 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-sm text-deep-200 font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-h-0 group-hover:max-h-24 overflow-hidden">
                      {service.description}
                    </p>
                    <div className="h-px w-0 group-hover:w-10 bg-gold-500 transition-all duration-500 mt-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/soins')}
              className="px-10 py-3 border border-gold-500/30 text-gold-400 text-[10px] tracking-[0.35em] uppercase font-light hover:bg-gold-500/10 hover:border-gold-500 transition-all duration-300"
            >
              Voir tous nos soins
            </button>
          </div>
        </div>
      </section>

      {/* ── AMBIANCE ── */}
      <section className="fade-in-section py-28 px-6 bg-deep-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
          backgroundImage:
            'radial-gradient(circle at 25% 50%, #c4953a 0%, transparent 55%), radial-gradient(circle at 75% 50%, #7c3aed 0%, transparent 55%)',
        }} />

        <div className="max-w-6xl mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px w-8 bg-gold-500/50" />
                <span className="text-[10px] tracking-[0.5em] text-gold-500 uppercase">Notre espace</span>
              </div>
              <h2 className="playfair text-4xl md:text-5xl font-light text-cream mb-8 leading-tight">
                Une atmosphère
                <br />
                <em className="italic font-light">enchanteresse</em>
              </h2>
              <p className="text-sm text-deep-200 font-light leading-relaxed mb-5">
                Pénétrez dans notre salle de relaxation orientale, baignée d'une lumière dorée et tamisée.
                Lanternes marocaines suspendues, voiles de soie et senteurs d'orient créent une bulle hors du temps.
              </p>
              <p className="text-sm text-deep-200 font-light leading-relaxed mb-10">
                Notre terrasse zen, avec ses chaises longues face à un jardin verdoyant, vous invite à
                prolonger l'instant de sérénité dans un écrin naturel et paisible.
              </p>
              <button
                onClick={() => navigate('/reserver')}
                className="px-8 py-3 bg-gold-500 text-deep-950 text-[10px] tracking-[0.35em] uppercase font-medium hover:bg-gold-400 transition-all duration-300"
              >
                Vivre l'expérience
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="h-52 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3985321/pexels-photo-3985321.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Ambiance Zaïna"
                    className="w-full h-full object-cover opacity-75 hover:opacity-100 hover:scale-105 transition-all duration-500"
                  />
                </div>
                <div className="h-36 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Soin Zaïna"
                    className="w-full h-full object-cover opacity-75 hover:opacity-100 hover:scale-105 transition-all duration-500"
                  />
                </div>
              </div>
              <div className="space-y-3 mt-10">
                <div className="h-36 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Détente Zaïna"
                    className="w-full h-full object-cover opacity-75 hover:opacity-100 hover:scale-105 transition-all duration-500"
                  />
                </div>
                <div className="h-52 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3985327/pexels-photo-3985327.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Rituel Zaïna"
                    className="w-full h-full object-cover opacity-75 hover:opacity-100 hover:scale-105 transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TÉMOIGNAGES ── */}
      <section className="py-28 px-6 bg-cream">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-10 bg-gold-400/40" />
              <span className="text-gold-500 text-sm">✦</span>
              <div className="h-px w-10 bg-gold-400/40" />
            </div>
            <p className="text-[10px] tracking-[0.55em] text-gold-600 uppercase mb-4 font-light">Témoignages</p>
            <h2 className="playfair text-4xl md:text-5xl font-light text-deep-900 tracking-wide">
              Elles nous font confiance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial bg-white p-8 border-l-2 border-gold-400 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex mb-4 gap-0.5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-500 fill-current" />
                  ))}
                </div>
                <p className="text-deep-700 font-light leading-relaxed mb-6 italic text-sm">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-px bg-gold-400" />
                  <p className="text-deep-900 font-medium text-sm tracking-wide">{testimonial.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="py-36 px-6 bg-deep-950 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-900/8 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-900/8 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="h-px w-16 bg-gold-500/35" />
            <span className="text-gold-400 text-xl">✦</span>
            <div className="h-px w-16 bg-gold-500/35" />
          </div>

          <h2 className="playfair text-5xl md:text-6xl font-light text-cream mb-6 tracking-wide leading-tight">
            Votre rituel vous attend
          </h2>

          <p className="text-sm text-deep-200 font-light mb-12 leading-relaxed max-w-xl mx-auto">
            Offrez-vous un moment de beauté et de sérénité absolue. Réservez votre soin en ligne et
            laissez-nous vous transporter au cœur de l'orient.
          </p>

          <button
            onClick={() => navigate('/reserver')}
            className="px-12 py-4 bg-gold-500 text-deep-950 text-[11px] tracking-[0.4em] uppercase font-medium hover:bg-gold-400 transition-all duration-300 shadow-lg shadow-gold-900/20 hover:scale-105"
          >
            Réserver maintenant
          </button>
        </div>
      </section>
    </div>
  );
}
