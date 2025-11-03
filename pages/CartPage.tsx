import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useCart } from '../contexts/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Separator } from '../components/ui/separator';

interface CartPageProps {
  onNavigate: (page: string) => void;
}

export function CartPage({ onNavigate }: CartPageProps) {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  const shippingCost = totalPrice > 150 ? 0 : 9.99;
  const taxRate = 0.21; // IVA 21%
  const subtotal = totalPrice;
  const tax = subtotal * taxRate;
  const total = subtotal + shippingCost;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 pt-24 pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="bg-slate-900/50 border-slate-800 p-12 text-center max-w-2xl mx-auto">
              <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-10 h-10 text-slate-600" />
              </div>
              <h2 className="text-white mb-3">Tu carrito está vacío</h2>
              <p className="text-slate-400 mb-6">
                Añade productos al carrito para continuar con tu compra
              </p>
              <Button
                size="lg"
                onClick={() => onNavigate('products')}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
              >
                Explorar Productos
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-white mb-2">
            Carrito de
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Compras
            </span>
          </h1>
          <p className="text-slate-400">{items.length} producto(s) en tu carrito</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-slate-900/50 border-slate-800 p-4">
                  <div className="flex gap-4">
                    {/* Image */}
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-slate-800 flex-shrink-0">
                      <ImageWithFallback
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-4 mb-2">
                        <div>
                          <h3 className="text-white mb-1 line-clamp-2">{item.product.name}</h3>
                          <p className="text-slate-400 text-sm">{item.product.brand}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors flex-shrink-0"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity */}
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="border-slate-700 h-8 w-8 p-0"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <div className="w-12 text-center text-white">{item.quantity}</div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            disabled={item.quantity >= item.product.stock}
                            className="border-slate-700 h-8 w-8 p-0"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <div className="text-cyan-400 text-lg">
                            €{(item.product.price * item.quantity).toFixed(2)}
                          </div>
                          <div className="text-slate-500 text-xs">
                            €{item.product.price.toFixed(2)} / ud
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}

            {/* Clear cart */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                variant="ghost"
                onClick={clearCart}
                className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Vaciar carrito
              </Button>
            </motion.div>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <Card className="bg-slate-900/50 border-slate-800 p-6 sticky top-24">
              <h3 className="text-white mb-6">Resumen del Pedido</h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-slate-300">
                  <span>Subtotal</span>
                  <span>€{subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-slate-300">
                  <span>Envío</span>
                  <span className={shippingCost === 0 ? 'text-green-500' : ''}>
                    {shippingCost === 0 ? 'GRATIS' : `€${shippingCost.toFixed(2)}`}
                  </span>
                </div>

                {shippingCost > 0 && (
                  <div className="text-xs text-slate-400 bg-slate-800/50 p-2 rounded">
                    Envío gratis en pedidos superiores a €150
                  </div>
                )}

                <div className="flex justify-between text-slate-300">
                  <span>IVA (21%)</span>
                  <span>€{tax.toFixed(2)}</span>
                </div>

                <Separator className="bg-slate-800" />

                <div className="flex justify-between">
                  <span className="text-white">Total</span>
                  <span className="text-cyan-400 text-2xl">€{total.toFixed(2)}</span>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 mb-3"
              >
                Proceder al Pago
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={() => onNavigate('products')}
                className="w-full border-slate-700"
              >
                Seguir Comprando
              </Button>

              {/* Security badges */}
              <div className="mt-6 pt-6 border-t border-slate-800 space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center">
                    🔒
                  </div>
                  <span>Pago 100% seguro</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center">
                    🚚
                  </div>
                  <span>Envío rápido 24-48h</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center">
                    🔄
                  </div>
                  <span>Devolución 30 días</span>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
