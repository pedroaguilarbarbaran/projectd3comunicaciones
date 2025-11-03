import { motion } from 'motion/react';
import { Zap, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const footerLinks = {
    Productos: ['Cables', 'Switches', 'Transceivers', 'Antenas', 'Access Points'],
    Empresa: ['Sobre Nosotros', 'Contacto', 'Blog', 'Carreras', 'Partners'],
    Soporte: ['Centro de Ayuda', 'FAQ', 'Envíos', 'Devoluciones', 'Garantía'],
    Legal: ['Privacidad', 'Términos', 'Cookies', 'Aviso Legal', 'RGPD'],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-white">
                DS3 <span className="text-cyan-400">Comunicaciones</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-xs">
              Proveedor especializado en equipos de red y telecomunicaciones. 
              Cables, switches, antenas y más con stock inmediato.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-4">
              <h4 className="text-white">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => {
                        if (onNavigate) {
                          if (link === 'Sobre Nosotros') onNavigate('about');
                          else if (link === 'Contacto') onNavigate('contact');
                          else onNavigate('products');
                        }
                      }}
                      className="text-slate-400 hover:text-cyan-400 transition-colors text-sm text-left"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2025 DS3 Comunicaciones. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors">
              Política de Privacidad
            </a>
            <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors">
              Términos de Servicio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
