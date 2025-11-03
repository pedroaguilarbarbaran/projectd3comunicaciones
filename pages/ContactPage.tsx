import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('¡Mensaje enviado! Nos pondremos en contacto pronto.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      message: '',
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Teléfono',
      details: ['+34 91 123 45 67', '+34 900 123 456'],
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['ventas@ds3comunicaciones.com', 'soporte@ds3comunicaciones.com'],
      color: 'from-blue-500 to-purple-600',
    },
    {
      icon: MapPin,
      title: 'Oficina',
      details: ['Calle Ejemplo 123', '28001 Madrid, España'],
      color: 'from-purple-500 to-pink-600',
    },
    {
      icon: Clock,
      title: 'Horario',
      details: ['Lunes - Viernes: 9:00 - 18:00', 'Sábado: 10:00 - 14:00'],
      color: 'from-orange-500 to-red-600',
    },
  ];

  const faqs = [
    {
      question: '¿Tienen stock disponible?',
      answer:
        'Sí, mantenemos stock permanente de más de 10,000 productos para entrega inmediata.',
    },
    {
      question: '¿Cuál es el tiempo de entrega?',
      answer: 'Realizamos entregas en 24-48 horas en península. Envío gratis en pedidos >€150.',
    },
    {
      question: '¿Ofrecen garantía?',
      answer:
        'Todos nuestros productos incluyen garantía oficial del fabricante. Aceptamos devoluciones en 30 días.',
    },
    {
      question: '¿Hacen proyectos a medida?',
      answer:
        'Sí, nuestro equipo técnico puede asesorarte y diseñar soluciones personalizadas para tu empresa.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center space-y-6"
          >
            <h1 className="text-white">
              Contáctanos
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Estamos Aquí Para Ayudarte
              </span>
            </h1>
            <p className="text-slate-300 text-lg">
              ¿Tienes alguna pregunta? Nuestro equipo está listo para asistirte
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-slate-900/50 border-slate-800 p-6 h-full hover:border-cyan-500/50 transition-all">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${info.color} flex items-center justify-center mb-4`}
                  >
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-white mb-3">{info.title}</h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-slate-400 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-16 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-900/50 border-slate-800 p-8">
                <h2 className="text-white mb-6">Envíanos un Mensaje</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-slate-300">
                        Nombre completo *
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Juan Pérez"
                        className="bg-slate-950/50 border-slate-700 text-white"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-slate-300">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="juan@empresa.com"
                        className="bg-slate-950/50 border-slate-700 text-white"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-slate-300">
                        Teléfono *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+34 600 000 000"
                        className="bg-slate-950/50 border-slate-700 text-white"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-slate-300">
                        Empresa
                      </Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Nombre de tu empresa"
                        className="bg-slate-950/50 border-slate-700 text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-slate-300">
                      Asunto *
                    </Label>
                    <Select
                      value={formData.subject}
                      onValueChange={(value) => setFormData({ ...formData, subject: value })}
                    >
                      <SelectTrigger className="bg-slate-950/50 border-slate-700 text-white">
                        <SelectValue placeholder="Selecciona un asunto" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-700 text-white">
                        <SelectItem value="cotizacion">Cotización de proyecto</SelectItem>
                        <SelectItem value="producto">Consulta de producto</SelectItem>
                        <SelectItem value="soporte">Soporte técnico</SelectItem>
                        <SelectItem value="facturacion">Facturación</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-slate-300">
                      Mensaje *
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Cuéntanos cómo podemos ayudarte..."
                      className="bg-slate-950/50 border-slate-700 text-white min-h-[150px]"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white border-0 group"
                  >
                    Enviar Mensaje
                    <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </Card>
            </motion.div>

            {/* Map and additional info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Map placeholder */}
              <Card className="bg-slate-900/50 border-slate-800 overflow-hidden h-[400px]">
                <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                  <div className="text-center text-slate-500">
                    <MapPin className="w-12 h-12 mx-auto mb-3" />
                    <p>Calle Ejemplo 123</p>
                    <p>28001 Madrid, España</p>
                  </div>
                </div>
              </Card>

              {/* Additional info */}
              <Card className="bg-gradient-to-br from-cyan-500 to-blue-600 border-0 p-6">
                <h3 className="text-white mb-3">¿Necesitas ayuda inmediata?</h3>
                <p className="text-white/80 text-sm mb-4">
                  Llámanos ahora y te atenderemos de inmediato
                </p>
                <Button className="w-full bg-white text-cyan-600 hover:bg-slate-100">
                  <Phone className="w-4 h-4 mr-2" />
                  +34 91 123 45 67
                </Button>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-white mb-4">Preguntas Frecuentes</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Encuentra respuestas rápidas a las consultas más comunes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-slate-900/50 border-slate-800 p-6">
                  <h3 className="text-white mb-3">{faq.question}</h3>
                  <p className="text-slate-400 text-sm">{faq.answer}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
