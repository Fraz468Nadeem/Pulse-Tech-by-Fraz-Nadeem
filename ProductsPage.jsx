import React, { useState, useMemo } from 'react';
import { products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import { Helmet } from 'react-helmet';
import { Filter, SlidersHorizontal } from 'lucide-react';

const ProductsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular');

  const categories = ['All', 'Headphones', 'Smartwatches', 'Computer Accessories', 'Sound Items'];

  const filteredProducts = useMemo(() => {
    let result = [...products];
    
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }
    
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        // Mock newest by ID for now
        result.reverse();
        break;
      case 'popular':
      default:
        result.sort((a, b) => b.rating - a.rating);
        break;
    }
    
    return result;
  }, [activeCategory, sortBy]);

  return (
    <div className="min-h-screen bg-background py-12">
      <Helmet>
        <title>Shop Products | Pulse Tech</title>
        <meta name="description" content="Browse our premium selection of tech and audio equipment." />
      </Helmet>

      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">All Products</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Upgrade your setup with our carefully curated selection of premium gear.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 shrink-0 space-y-8">
            <div>
              <div className="flex items-center gap-2 font-headings font-semibold text-lg mb-4 text-foreground pb-2 border-b">
                <Filter className="h-5 w-5" />
                Categories
              </div>
              <ul className="space-y-2">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        activeCategory === cat 
                          ? 'bg-primary text-primary-foreground font-medium' 
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 bg-muted/30 p-4 rounded-xl border">
              <span className="text-sm font-medium text-muted-foreground">
                Showing <strong className="text-foreground">{filteredProducts.length}</strong> products
              </span>
              
              <div className="flex items-center gap-3">
                <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent border-0 text-sm font-medium text-foreground focus:ring-0 cursor-pointer outline-none"
                >
                  <option value="popular">Most Popular</option>
                  <option value="newest">Newest Arrivals</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-muted/20 rounded-2xl border border-dashed">
                <h3 className="text-lg font-semibold text-foreground mb-2">No products found</h3>
                <p className="text-muted-foreground">Try adjusting your filters or search criteria.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;