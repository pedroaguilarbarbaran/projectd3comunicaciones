import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Award, Users, Package, TrendingUp, Target, Heart, Zap } from 'lucide-react';

export function AboutPage() {
  const values = [
    {
      icon: Award,
      title: 'Calidad Garantizada',
      description: 'Solo trabajamos con productos originales de las mejores marcas',
    },
    {
      icon: Users,
      title: 'Atención Personalizada',
      description: 'Equipo técnico especializado para asesorarte en todo momento',
    },
    {
      icon: Package,
      title: 'Stock Permanente',
      description: 'Más de 10,000 productos disponibles para entrega inmediata',
    },
    {
      icon: TrendingUp,
      title: 'Mejores Precios',
      description: 'Precios competitivos y ofertas especiales para empresas',
    },
  ];

  const stats = [
    { value: '15+', label: 'Años de Experiencia' },
    { value: '500+', label: 'Clientes Empresariales' },
    { value: '10K+', label: 'Productos en Catálogo' },
    { value: '98%', label: 'Satisfacción del Cliente' },
  ];

  const team = [
    {
      name: 'Departamento Comercial',
      description: 'Gestión de pedidos y atención al cliente',
      icon: '💼',
    },
    {
      name: 'Soporte Técnico',
      description: 'Asesoramiento especializado en soluciones de red',
      icon: '🔧',
    },
    {
      name: 'Logística',
      description: 'Gestión de almacén y envíos rápidos',
      icon: '📦',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center space-y-6"
          >
            <h1 className="text-white">
              Sobre
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                DS3 Comunicaciones
              </span>
            </h1>
            <p className="text-slate-300 text-lg">
              Somos proveedores especializados en equipos de red y telecomunicaciones con más de 15
              años de experiencia en el sector. Ofrecemos soluciones integrales para empresas de
              todos los tamaños.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-900/50 border-slate-800 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1740914994657-f1cdffdc418e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBzdG9yYWdlJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzYyMTg0NjI3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Warehouse"
                  className="w-full h-[400px] object-cover"
                />
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-white">Nuestra Misión</h2>
              </div>
              <p className="text-slate-300">
                Proporcionar a nuestros clientes los mejores productos de red y telecomunicaciones
                del mercado, con stock permanente, precios competitivos y un servicio de atención al
                cliente excepcional.
              </p>
              <p className="text-slate-300">
                Nos especializamos en cables de red Cat 6, Cat 6A y Cat 7A, fibra óptica, switches
                de las principales marcas, módulos transceivers, antenas para enlaces WiFi y access
                points empresariales.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-slate-900/50 border-slate-800 p-6 text-center">
                  <div className="text-cyan-400 text-4xl mb-2">{stat.value}</div>
                  <div className="text-slate-400">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-white mb-4">Nuestros Valores</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Principios que guían nuestro trabajo diario
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-slate-900/50 border-slate-800 p-6 h-full hover:border-cyan-500/50 transition-all">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-white mb-2">{value.title}</h3>
                  <p className="text-slate-400 text-sm">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-white mb-4">Nuestro Equipo</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Profesionales especializados comprometidos con tu éxito
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-slate-900/50 border-slate-800 p-6 text-center">
                  <div className="text-6xl mb-4">{member.icon}</div>
                  <h3 className="text-white mb-2">{member.name}</h3>
                  <p className="text-slate-400 text-sm">{member.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-16 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-white mb-8">Marcas Oficiales</h2>
            <div className="flex flex-wrap items-center justify-center gap-12">
              {['Cisco', 'Ubiquiti', 'D-LINK', 'HP', 'MikroTik', 'TRENDnet', 'TP-LINK', 'L-com'].map(
                (brand, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="text-slate-500 hover:text-cyan-400 transition-colors text-xl"
                  >
                    {brand}
                  </motion.div>
                )
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-white">¿Quieres trabajar con nosotros?</h2>
            <p className="text-slate-300 text-lg">
              Estamos buscando profesionales apasionados por la tecnología y el servicio al cliente
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
