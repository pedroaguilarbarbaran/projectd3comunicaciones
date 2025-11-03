import { motion } from 'motion/react';
import { ShoppingCart, Search, Menu, X, Zap, User, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalItems } = useCart();

  const navItems = [
    { id: 'home', label: 'Inicio' },
    { id: 'products', label: 'Productos' },
    { id: 'about', label: 'Nosotros' },
    { id: 'contact', label: 'Contacto' },
  ];

  const productCategories = [
    { id: 'cables', label: 'Cables' },
    { id: 'switches', label: 'Switches' },
    { id: 'transceivers', label: 'Transceivers' },
    { id: 'antenas', label: 'Antenas' },
    { id: 'access-points', label: 'Access Points' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800"
    >
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-white hidden md:block">
              DS3 <span className="text-cyan-400">Comunicaciones</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) =>
              item.id === 'products' ? (
                <DropdownMenu key={item.id}>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-slate-300 hover:text-cyan-400 transition-colors">
                    {item.label}
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-slate-900 border-slate-800">
                    <DropdownMenuItem
                      onClick={() => onNavigate('products')}
                      className="text-slate-300 hover:text-cyan-400 focus:text-cyan-400"
                    >
                      Todos los productos
                    </DropdownMenuItem>
                    {productCategories.map((cat) => (
                      <DropdownMenuItem
                        key={cat.id}
                        onClick={() => onNavigate(`products?category=${cat.id}`)}
                        className="text-slate-300 hover:text-cyan-400 focus:text-cyan-400"
                      >
                        {cat.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`relative group ${
                    currentPage === item.id ? 'text-cyan-400' : 'text-slate-300'
                  } hover:text-cyan-400 transition-colors`}
                >
                  {item.label}
                  {currentPage === item.id && (
                    <span className="absolute -bottom-6 left-0 right-0 h-0.5 bg-cyan-400" />
                  )}
                </button>
              )
            )}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="hidden md:block">
              {searchOpen ? (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 240, opacity: 1 }}
                  className="relative"
                >
                  <Input
                    autoFocus
                    placeholder="Buscar productos..."
                    onBlur={() => setSearchOpen(false)}
                    className="bg-slate-900 border-slate-700 text-white pr-8"
                  />
                  <Search className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                </motion.div>
              ) : (
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setSearchOpen(true)}
                  className="text-slate-400 hover:text-cyan-400"
                >
                  <Search className="w-5 h-5" />
                </Button>
              )}
            </div>

            {/* User */}
            <Button
              size="icon"
              variant="ghost"
              className="text-slate-400 hover:text-cyan-400 hidden md:flex"
            >
              <User className="w-5 h-5" />
            </Button>

            {/* Cart */}
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onNavigate('cart')}
              className="text-slate-400 hover:text-cyan-400 relative"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-cyan-500 text-white text-xs">
                  {totalItems}
                </Badge>
              )}
            </Button>

            {/* Mobile menu */}
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-slate-400"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden pb-4 border-t border-slate-800"
          >
            <div className="flex flex-col gap-2 pt-4">
              <div className="relative mb-2">
                <Input
                  placeholder="Buscar productos..."
                  className="bg-slate-900 border-slate-700 text-white pr-8"
                />
                <Search className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsOpen(false);
                  }}
                  className={`text-left py-2 px-2 rounded ${
                    currentPage === item.id
                      ? 'text-cyan-400 bg-cyan-500/10'
                      : 'text-slate-300 hover:bg-slate-800'
                  } transition-colors`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
