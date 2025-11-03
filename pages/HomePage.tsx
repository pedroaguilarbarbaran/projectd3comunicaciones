import { motion } from 'motion/react';
import { ArrowRight, Package, Shield, Truck, Headphones, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { products } from '../data/products';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';

interface HomePageProps {
  onNavigate: (page: string, params?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { addToCart } = useCart();
  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);

  const features = [
    {
      icon: Package,
      title: 'Stock Disponible',
      description: 'Más de 10,000 productos en inventario',
    },
    {
      icon: Truck,
      title: 'Envío Rápido',
      description: 'Entrega en 24-48h en península',
    },
    {
      icon: Shield,
      title: 'Garantía Oficial',
      description: 'Productos con garantía del fabricante',
    },
    {
      icon: Headphones,
      title: 'Soporte Técnico',
      description: 'Asesoramiento especializado',
    },
  ];

  const brands = [
    'Cisco',
    'Ubiquiti',
    'D-LINK',
    'HP',
    'MikroTik',
    'TRENDnet',
    'TP-LINK',
    'L-com',
  ];

  const handleAddToCart = (product: any) => {
    addToCart(product);
    toast.success(`${product.name} añadido al carrito`);
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 pt-32 pb-20">
        {/* Background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        {/* Gradient orbs */}
        <motion.div
          className="absolute top-20 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <Badge variant="outline" className="border-cyan-500/50 text-cyan-400">
                Proveedor Líder en Equipos de Red
              </Badge>

              <div className="space-y-4">
                <h1 className="text-white">
                  Equipos de Red y
                  <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                    Telecomunicaciones
                  </span>
                </h1>

                <p className="text-slate-300 text-lg">
                  Cables, switches, antenas y más. Las mejores marcas al mejor precio con stock
                  inmediato y envío rápido.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  onClick={() => onNavigate('products')}
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white border-0 group"
                >
                  Ver Catálogo
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => onNavigate('contact')}
                  className="border-cyan-500/50 text-cyan-300 hover:bg-cyan-500/10"
                >
                  Cotizar Proyecto
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="space-y-1">
                  <div className="text-cyan-400">10,000+</div>
                  <div className="text-slate-400 text-sm">Productos</div>
                </div>
                <div className="space-y-1">
                  <div className="text-cyan-400">500+</div>
                  <div className="text-slate-400 text-sm">Empresas</div>
                </div>
                <div className="space-y-1">
                  <div className="text-cyan-400">24/48h</div>
                  <div className="text-slate-400 text-sm">Entrega</div>
                </div>
              </div>
            </motion.div>

            {/* Right content - Featured image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden border border-cyan-500/20 backdrop-blur-sm bg-slate-900/50">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwY2FibGVzJTIwZGF0YWNlbnRlcnxlbnwxfHx8fDE3NjIxNTM4OTN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Network Equipment"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <h3 className="text-xl">Stock Permanente</h3>
                  <p className="text-slate-300">Disponibilidad inmediata de todos nuestros productos</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-slate-900/50 border-slate-800 p-6 hover:border-cyan-500/50 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white mb-1">{feature.title}</h3>
                      <p className="text-slate-400 text-sm">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-white mb-4">
              Productos
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Destacados
              </span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Los productos más populares con la mejor relación calidad-precio
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-slate-900/50 border-slate-800 overflow-hidden hover:border-cyan-500/50 transition-all group">
                  <div className="relative h-48 overflow-hidden bg-slate-800">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <Badge className="absolute top-3 right-3 bg-cyan-500 text-white">
                      {product.brand}
                    </Badge>
                  </div>
                  <div className="p-4 space-y-3">
                    <div>
                      <h3 className="text-white mb-1 line-clamp-2">{product.name}</h3>
                      <p className="text-slate-400 text-sm line-clamp-2">{product.description}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-cyan-400 text-2xl">€{product.price.toFixed(2)}</div>
                        <div className="text-slate-500 text-xs">
                          Stock: {product.stock} unidades
                        </div>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => handleAddToCart(product)}
                        className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
                      >
                        Añadir
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              onClick={() => onNavigate('products')}
              variant="outline"
              className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
            >
              Ver Todos los Productos
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-16 bg-slate-900/50 border-y border-slate-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-white mb-2">Marcas Oficiales</h2>
            <p className="text-slate-400">Distribuidores autorizados de las mejores marcas</p>
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-12">
            {brands.map((brand, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="text-slate-500 hover:text-cyan-400 transition-colors text-xl cursor-pointer"
              >
                {brand}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center space-y-6"
          >
            <h2 className="text-white">
              ¿Necesitas ayuda con tu proyecto?
            </h2>
            <p className="text-slate-300 text-lg">
              Nuestro equipo de expertos está listo para asesorarte y diseñar la solución perfecta
              para tu infraestructura de red.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => onNavigate('contact')}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
              >
                Contactar Ahora
              </Button>
              <Button
                size="lg"
                onClick={() => onNavigate('about')}
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
              >
                Conocer Más
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
