import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-deep-950 border-t border-gold-900/20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="mb-6">
              <p className="text-[10px] tracking-[0.4em] text-gold-500 uppercase mb-1 font-light">✦ Institut ✦</p>
              <h3 className="playfair text-4xl font-light text-cream tracking-[0.15em]">Zaïna</h3>
            </div>
            <p className="text-sm text-deep-300 font-light leading-relaxed">
              Un havre de bien-être oriental au cœur de Haubourdin. Rituels authentiques, soins d'exception et sérénité absolue.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] font-medium text-gold-500 mb-6 tracking-[0.35em] uppercase">Nous Trouver</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-sm text-deep-300">
                <MapPin className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                <span className="font-light leading-relaxed">Haubourdin, Nord (59320)<br />France</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-deep-300">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <span className="font-light">Contactez-nous</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-deep-300">
                <Mail className="w-4 h-4 text-gold-500 shrink-0" />
                <span className="font-light">contact@zaina-institut.fr</span>
              </div>
              <div className="flex items-start space-x-3 text-sm text-deep-300">
                <Clock className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                <span className="font-light leading-relaxed">
                  Lun – Sam : 9h00 – 19h00<br />
                  Dimanche : sur rendez-vous
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-medium text-gold-500 mb-6 tracking-[0.35em] uppercase">Nous Suivre</h4>
            <div className="flex space-x-4 mb-8">
              <a
                href="https://instagram.com"
                className="w-10 h-10 rounded-full border border-gold-900/50 flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-deep-950 hover:border-gold-500 transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                className="w-10 h-10 rounded-full border border-gold-900/50 flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-deep-950 hover:border-gold-500 transition-all duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
            <div className="border-t border-gold-900/20 pt-6">
              <p className="text-xs text-deep-400 font-light leading-relaxed">
                Chaque soin est une invitation au voyage. Offrez-vous un rituel d'orient.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gold-900/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-deep-500 font-light">© 2025 Zaïna Institut – Tous droits réservés</p>
          <p className="text-xs text-deep-600 font-light">Mentions légales · Politique de confidentialité</p>
        </div>
      </div>
    </footer>
  );
}
