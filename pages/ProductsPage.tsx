import { motion } from 'motion/react';
import { useState, useMemo } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { products, categories, brands as allBrands } from '../data/products';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';
import { Search, SlidersHorizontal, X, ChevronRight } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';

interface ProductsPageProps {
  onNavigate: (page: string, productId?: string) => void;
  initialCategory?: string;
}

export function ProductsPage({ onNavigate, initialCategory }: ProductsPageProps) {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Brand filter
    if (selectedBrands.length > 0) {
      filtered = filtered.filter((p) => selectedBrands.includes(p.brand));
    }

    // Price filter
    filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return filtered;
  }, [searchQuery, selectedCategory, selectedBrands, priceRange, sortBy]);

  const handleAddToCart = (product: any) => {
    addToCart(product);
    toast.success(`${product.name} añadido al carrito`);
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedBrands([]);
    setPriceRange([0, 2000]);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-white mb-4">
            Catálogo de
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Productos
            </span>
          </h1>
          <p className="text-slate-400">
            Explora nuestra amplia selección de equipos de red y telecomunicaciones
          </p>
        </motion.div>

        {/* Search and filters bar */}
        <div className="mb-8 space-y-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Input
                placeholder="Buscar productos, marcas, modelos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-900 border-slate-700 text-white pr-10"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[200px] bg-slate-900 border-slate-700 text-white">
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-700 text-white">
                <SelectItem value="featured">Destacados</SelectItem>
                <SelectItem value="price-asc">Precio: Menor a Mayor</SelectItem>
                <SelectItem value="price-desc">Precio: Mayor a Menor</SelectItem>
                <SelectItem value="name">Nombre: A-Z</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="border-slate-700 text-slate-300 lg:hidden"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filtros
            </Button>
          </div>

          {/* Active filters */}
          {(selectedCategory !== 'all' || selectedBrands.length > 0 || searchQuery) && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400 text-sm">Filtros activos:</span>
              {selectedCategory !== 'all' && (
                <Badge
                  variant="secondary"
                  className="bg-cyan-500/10 text-cyan-400 cursor-pointer"
                  onClick={() => setSelectedCategory('all')}
                >
                  {categories.find((c) => c.id === selectedCategory)?.name}
                  <X className="w-3 h-3 ml-1" />
                </Badge>
              )}
              {selectedBrands.map((brand) => (
                <Badge
                  key={brand}
                  variant="secondary"
                  className="bg-cyan-500/10 text-cyan-400 cursor-pointer"
                  onClick={() => toggleBrand(brand)}
                >
                  {brand}
                  <X className="w-3 h-3 ml-1" />
                </Badge>
              ))}
              {searchQuery && (
                <Badge
                  variant="secondary"
                  className="bg-cyan-500/10 text-cyan-400 cursor-pointer"
                  onClick={() => setSearchQuery('')}
                >
                  "{searchQuery}"
                  <X className="w-3 h-3 ml-1" />
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-cyan-400 h-7"
              >
                Limpiar todo
              </Button>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside
            className={`lg:block ${showFilters ? 'block' : 'hidden'} lg:col-span-1 space-y-6`}
          >
            {/* Categories */}
            <Card className="bg-slate-900/50 border-slate-800 p-4">
              <h3 className="text-white mb-4">Categorías</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left px-3 py-2 rounded transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-cyan-500/10 text-cyan-400'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  Todos los productos
                </button>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 rounded transition-colors flex items-center gap-2 ${
                      selectedCategory === category.id
                        ? 'bg-cyan-500/10 text-cyan-400'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span>{category.icon}</span>
                    <span>{category.name}</span>
                  </button>
                ))}
              </div>
            </Card>

            {/* Brands */}
            <Card className="bg-slate-900/50 border-slate-800 p-4">
              <h3 className="text-white mb-4">Marcas</h3>
              <div className="space-y-3">
                {allBrands.map((brand) => (
                  <div key={brand} className="flex items-center gap-2">
                    <Checkbox
                      id={brand}
                      checked={selectedBrands.includes(brand)}
                      onCheckedChange={() => toggleBrand(brand)}
                      className="border-slate-600 data-[state=checked]:bg-cyan-500"
                    />
                    <label
                      htmlFor={brand}
                      className="text-slate-300 text-sm cursor-pointer flex-1"
                    >
                      {brand}
                    </label>
                  </div>
                ))}
              </div>
            </Card>

            {/* Price Range */}
            <Card className="bg-slate-900/50 border-slate-800 p-4">
              <h3 className="text-white mb-4">Rango de Precio</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
                    className="bg-slate-950 border-slate-700 text-white"
                    placeholder="Min"
                  />
                  <span className="text-slate-400">-</span>
                  <Input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                    className="bg-slate-950 border-slate-700 text-white"
                    placeholder="Max"
                  />
                </div>
                <div className="text-slate-400 text-sm">
                  €{priceRange[0]} - €{priceRange[1]}
                </div>
              </div>
            </Card>
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="mb-4 text-slate-400">
              {filteredProducts.length} productos encontrados
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="bg-slate-900/50 border-slate-800 overflow-hidden hover:border-cyan-500/50 transition-all group h-full flex flex-col">
                      <button
                        onClick={() => onNavigate('product', product.id)}
                        className="relative h-48 overflow-hidden bg-slate-800 block"
                      >
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {product.featured && (
                          <Badge className="absolute top-3 left-3 bg-orange-500 text-white">
                            Destacado
                          </Badge>
                        )}
                        <Badge className="absolute top-3 right-3 bg-slate-900/90 text-white">
                          {product.brand}
                        </Badge>
                        {product.stock < 10 && (
                          <Badge className="absolute bottom-3 left-3 bg-red-500 text-white">
                            ¡Últimas unidades!
                          </Badge>
                        )}
                      </button>

                      <div className="p-4 space-y-3 flex-1 flex flex-col">
                        <div className="flex-1">
                          <button
                            onClick={() => onNavigate('product', product.id)}
                            className="text-left w-full"
                          >
                            <h3 className="text-white mb-1 line-clamp-2 hover:text-cyan-400 transition-colors">
                              {product.name}
                            </h3>
                          </button>
                          <p className="text-slate-400 text-sm line-clamp-2">
                            {product.description}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-baseline justify-between">
                            <div className="text-cyan-400 text-2xl">€{product.price.toFixed(2)}</div>
                            <div className="text-slate-500 text-xs">Stock: {product.stock}</div>
                          </div>

                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleAddToCart(product)}
                              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
                            >
                              Añadir al carrito
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => onNavigate('product', product.id)}
                              className="border-slate-700"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <Card className="bg-slate-900/50 border-slate-800 p-12 text-center">
                <p className="text-slate-400 mb-4">
                  No se encontraron productos con los filtros seleccionados
                </p>
                <Button onClick={clearFilters} variant="outline" className="border-cyan-500/50">
                  Limpiar filtros
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
