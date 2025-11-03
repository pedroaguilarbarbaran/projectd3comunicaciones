import { motion } from 'motion/react';
import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { products } from '../data/products';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';
import {
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  CheckCircle2,
  ChevronLeft,
  Minus,
  Plus,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (page: string, productId?: string) => void;
}

export function ProductDetailPage({ productId, onNavigate }: ProductDetailPageProps) {
  const product = products.find((p) => p.id === productId);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-950 pt-24 pb-12">
        <div className="container mx-auto px-4">
          <Card className="bg-slate-900/50 border-slate-800 p-12 text-center">
            <p className="text-slate-400 mb-4">Producto no encontrado</p>
            <Button onClick={() => onNavigate('products')} variant="outline">
              Volver al catálogo
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${quantity}x ${product.name} añadido al carrito`);
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm mb-8"
        >
          <button
            onClick={() => onNavigate('home')}
            className="text-slate-400 hover:text-cyan-400"
          >
            Inicio
          </button>
          <span className="text-slate-600">/</span>
          <button
            onClick={() => onNavigate('products')}
            className="text-slate-400 hover:text-cyan-400"
          >
            Productos
          </button>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300">{product.name}</span>
        </motion.div>

        {/* Product Details */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-slate-900/50 border-slate-800 overflow-hidden">
              <div className="relative h-[500px] bg-slate-800">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.featured && (
                  <Badge className="absolute top-4 left-4 bg-orange-500 text-white">
                    Destacado
                  </Badge>
                )}
              </div>
            </Card>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <Badge variant="outline" className="border-cyan-500/50 text-cyan-400 mb-3">
                {product.brand}
              </Badge>
              <h1 className="text-white mb-3">{product.name}</h1>
              <p className="text-slate-400">{product.description}</p>
            </div>

            <div className="flex items-baseline gap-4">
              <div className="text-cyan-400 text-4xl">€{product.price.toFixed(2)}</div>
              <div className="text-slate-500">IVA incluido</div>
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2">
              {product.stock > 10 ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-green-500">En stock ({product.stock} unidades)</span>
                </>
              ) : product.stock > 0 ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-orange-500" />
                  <span className="text-orange-500">
                    ¡Últimas {product.stock} unidades!
                  </span>
                </>
              ) : (
                <span className="text-red-500">Agotado</span>
              )}
            </div>

            {/* Quantity and Add to Cart */}
            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <div className="space-y-4">
                <div>
                  <label className="text-slate-300 text-sm mb-2 block">Cantidad</label>
                  <div className="flex items-center gap-3">
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={decrementQuantity}
                      disabled={quantity <= 1}
                      className="border-slate-700"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <div className="w-16 text-center text-white text-lg">{quantity}</div>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={incrementQuantity}
                      disabled={quantity >= product.stock}
                      className="border-slate-700"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Añadir al Carrito
                  </Button>
                  <Button size="lg" variant="outline" className="border-slate-700">
                    <Heart className="w-5 h-5" />
                  </Button>
                  <Button size="lg" variant="outline" className="border-slate-700">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-slate-900/50 border-slate-800 p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                    <Truck className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-white text-sm">Envío Rápido</div>
                    <div className="text-slate-400 text-xs">24-48h península</div>
                  </div>
                </div>
              </Card>
              <Card className="bg-slate-900/50 border-slate-800 p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-white text-sm">Garantía Oficial</div>
                    <div className="text-slate-400 text-xs">Del fabricante</div>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <Tabs defaultValue="specs" className="w-full">
            <TabsList className="bg-slate-900/50 border border-slate-800">
              <TabsTrigger value="specs" className="data-[state=active]:bg-cyan-500/10 data-[state=active]:text-cyan-400">
                Especificaciones
              </TabsTrigger>
              <TabsTrigger value="description" className="data-[state=active]:bg-cyan-500/10 data-[state=active]:text-cyan-400">
                Descripción
              </TabsTrigger>
              <TabsTrigger value="shipping" className="data-[state=active]:bg-cyan-500/10 data-[state=active]:text-cyan-400">
                Envío y Devoluciones
              </TabsTrigger>
            </TabsList>

            <TabsContent value="specs">
              <Card className="bg-slate-900/50 border-slate-800 p-6">
                <h3 className="text-white mb-4">Especificaciones Técnicas</h3>
                <div className="space-y-3">
                  {product.specs.map((spec, index) => (
                    <div
                      key={index}
                      className="flex justify-between py-3 border-b border-slate-800 last:border-0"
                    >
                      <span className="text-slate-400">{spec.label}</span>
                      <span className="text-white">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="description">
              <Card className="bg-slate-900/50 border-slate-800 p-6">
                <h3 className="text-white mb-4">Descripción del Producto</h3>
                <div className="text-slate-300 space-y-4">
                  <p>{product.description}</p>
                  <p>
                    Este producto de la marca {product.brand} es ideal para aplicaciones
                    profesionales y empresariales. Garantizamos la autenticidad y calidad de todos
                    nuestros productos.
                  </p>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="shipping">
              <Card className="bg-slate-900/50 border-slate-800 p-6">
                <h3 className="text-white mb-4">Información de Envío</h3>
                <div className="text-slate-300 space-y-4">
                  <p>
                    <strong className="text-white">Envío Express:</strong> Entrega en 24-48 horas
                    en península. Envío gratuito para pedidos superiores a €150.
                  </p>
                  <p>
                    <strong className="text-white">Devoluciones:</strong> Aceptamos devoluciones
                    dentro de los 30 días posteriores a la compra. El producto debe estar en
                    perfectas condiciones y con embalaje original.
                  </p>
                  <p>
                    <strong className="text-white">Garantía:</strong> Todos nuestros productos
                    incluyen garantía oficial del fabricante.
                  </p>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-white mb-6">Productos Relacionados</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedProducts.map((relProduct) => (
                <Card
                  key={relProduct.id}
                  className="bg-slate-900/50 border-slate-800 overflow-hidden hover:border-cyan-500/50 transition-all group cursor-pointer"
                  onClick={() => onNavigate('product', relProduct.id)}
                >
                  <div className="relative h-48 overflow-hidden bg-slate-800">
                    <ImageWithFallback
                      src={relProduct.image}
                      alt={relProduct.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 space-y-3">
                    <h3 className="text-white line-clamp-2">{relProduct.name}</h3>
                    <div className="flex items-center justify-between">
                      <div className="text-cyan-400 text-xl">€{relProduct.price.toFixed(2)}</div>
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(relProduct);
                          toast.success(`${relProduct.name} añadido al carrito`);
                        }}
                        className="bg-gradient-to-r from-cyan-500 to-blue-600"
                      >
                        Añadir
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Back button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12"
        >
          <Button
            variant="outline"
            onClick={() => onNavigate('products')}
            className="border-slate-700"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Volver al Catálogo
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
