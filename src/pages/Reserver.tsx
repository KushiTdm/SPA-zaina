import { useEffect, useState, FormEvent } from 'react';
import gsap from 'gsap';
import { Calendar, Clock, User, Mail, Phone, CheckCircle2 } from 'lucide-react';

const services = [
  { value: 'hammam-traditionnel', label: 'Hammam Traditionnel – 65€' },
  { value: 'rituel-royal', label: 'Rituel Royal Marocain – 95€' },
  { value: 'gommage-aromatique', label: 'Gommage Aromatique – 50€' },
  { value: 'massage-oriental', label: 'Massage Oriental – 90€' },
  { value: 'massage-pierres', label: 'Massage aux Pierres Chaudes – 110€' },
  { value: 'massage-dos', label: 'Massage Dos & Nuque – 45€' },
  { value: 'soin-argan', label: 'Soin Visage à l\'Argan – 75€' },
  { value: 'soin-rose', label: 'Soin Visage à la Rose du Maroc – 90€' },
  { value: 'masque-ghassoul', label: 'Masque Ghassoul – 55€' },
  { value: 'rehaussement-cils', label: 'Rehaussement de Cils – 70€' },
  { value: 'epilation-fil', label: 'Épilation Sourcils au Fil – 15€' },
  { value: 'journee-orientale', label: 'Journée Orientale (forfait) – 230€' },
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
];

const inputClass =
  'w-full px-4 py-3 bg-white border border-deep-100 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/10 transition-all duration-300 outline-none font-light text-deep-800 text-sm';

const labelClass = 'flex items-center space-x-2 text-xs font-medium text-deep-600 tracking-wide uppercase mb-2';

export default function Reserver() {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
  });

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.from('.page-title', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
      });
      gsap.from('.form-container', {
        opacity: 0,
        y: 40,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
      });
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setShowConfirmation(true);

    gsap.from('.confirmation-modal', {
      scale: 0.85,
      opacity: 0,
      duration: 0.5,
      ease: 'back.out(1.7)',
    });

    setTimeout(() => {
      setShowConfirmation(false);
      setFormData({ name: '', email: '', phone: '', service: '', date: '', time: '' });
    }, 4500);
  };

  return (
    <div className="min-h-screen bg-cream relative">
      {/* ── EN-TÊTE ── */}
      <div className="bg-deep-900 pt-36 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
          backgroundImage: 'radial-gradient(circle at 80% 20%, #c4953a 0%, transparent 50%)',
        }} />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-10 bg-gold-700/40" />
            <span className="text-gold-500 text-sm">✦</span>
            <div className="h-px w-10 bg-gold-700/40" />
          </div>
          <p className="text-[10px] tracking-[0.55em] text-gold-500 uppercase mb-4 font-light">Votre rituel</p>
          <h1 className="page-title playfair text-5xl md:text-6xl font-light text-cream mb-4 tracking-wide">
            Réserver
          </h1>
          <p className="text-sm text-deep-200 font-light">
            Offrez-vous un moment de pure sérénité orientale
          </p>
        </div>
      </div>

      {/* ── FORMULAIRE ── */}
      <div className="px-6 py-20">
        <div className="max-w-xl mx-auto">
          <div className="form-container bg-white shadow-sm border border-deep-50 p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Nom */}
              <div>
                <label className={labelClass}>
                  <User className="w-3.5 h-3.5 text-gold-500" />
                  <span>Nom complet</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClass}
                  placeholder="Votre nom"
                />
              </div>

              {/* Email */}
              <div>
                <label className={labelClass}>
                  <Mail className="w-3.5 h-3.5 text-gold-500" />
                  <span>Email</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClass}
                  placeholder="votre.email@exemple.com"
                />
              </div>

              {/* Téléphone */}
              <div>
                <label className={labelClass}>
                  <Phone className="w-3.5 h-3.5 text-gold-500" />
                  <span>Téléphone</span>
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={inputClass}
                  placeholder="+33 6 12 34 56 78"
                />
              </div>

              {/* Soin */}
              <div>
                <label className={labelClass}>
                  <span className="text-gold-500 text-sm">✦</span>
                  <span>Rituel souhaité</span>
                </label>
                <select
                  required
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className={inputClass + ' bg-white'}
                >
                  <option value="">Choisissez un rituel</option>
                  {services.map((service) => (
                    <option key={service.value} value={service.value}>
                      {service.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Heure */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>
                    <Calendar className="w-3.5 h-3.5 text-gold-500" />
                    <span>Date</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    <Clock className="w-3.5 h-3.5 text-gold-500" />
                    <span>Heure</span>
                  </label>
                  <select
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className={inputClass + ' bg-white'}
                  >
                    <option value="">Choisissez une heure</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 px-8 py-4 bg-gold-500 text-deep-950 text-[11px] tracking-[0.35em] uppercase font-medium hover:bg-gold-400 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.02]"
              >
                Confirmer ma réservation
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-deep-50 text-center">
              <p className="text-xs text-deep-400 font-light">
                Vous recevrez une confirmation par email sous 24h
              </p>
              <div className="flex items-center justify-center gap-3 mt-3">
                <div className="h-px w-8 bg-gold-400/30" />
                <span className="text-gold-500/60 text-xs">✦</span>
                <div className="h-px w-8 bg-gold-400/30" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── CONFIRMATION ── */}
      {showConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-deep-950/80 backdrop-blur-sm px-6">
          <div className="confirmation-modal bg-white p-10 md:p-14 max-w-md w-full text-center shadow-2xl border-t-2 border-gold-500">
            <div className="w-20 h-20 bg-gold-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-gold-500" />
            </div>
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-8 bg-gold-400/40" />
              <span className="text-gold-500 text-sm">✦</span>
              <div className="h-px w-8 bg-gold-400/40" />
            </div>
            <h2 className="playfair text-3xl font-light text-deep-900 mb-4">
              Réservation confirmée
            </h2>
            <p className="text-sm text-deep-600 font-light leading-relaxed">
              Merci {formData.name}&nbsp;! Nous avons bien reçu votre demande.
              Un email de confirmation vous sera envoyé sous peu.
            </p>
            <p className="text-xs text-gold-600 font-light mt-4 tracking-wide">
              Zaïna Institut vous attend avec impatience.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
