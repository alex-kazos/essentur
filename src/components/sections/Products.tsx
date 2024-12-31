import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { Button } from '../ui/Button';
import type { Product } from '@/types';

function ProductCard({ product }: { product: Product }) {
  const { icon: Icon } = product;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="bg-card rounded-xl border border-border overflow-hidden max-w-xl w-full"
    >
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="p-3 bg-accent/10 rounded-xl">
            <Icon className="h-8 w-8 text-accent" />
          </div>
          <span className="px-3 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full">
            {product.industry}
          </span>
        </div>

        <h3 className="text-2xl font-bold mb-4">{product.name}</h3>
        <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
          {product.description}
        </p>
        
        <div className="grid grid-cols-3 gap-6 mb-8">
          {product.analytics.map(({ icon: Icon, value, label }) => (
            <div key={label} className="text-center p-4 bg-black/20 rounded-xl">
              <Icon className="h-6 w-6 mx-auto mb-3 text-accent" />
              <div className="font-bold text-xl mb-1">{value}</div>
              <div className="text-sm text-muted-foreground">{label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {product.features.map((feature) => (
            <motion.div
              key={feature}
              className="flex items-center gap-2 p-3 bg-black/10 rounded-xl"
              whileHover={{ scale: 1.02 }}
            >
              <span className="w-2 h-2 bg-accent rounded-full" />
              <span className="text-sm">{feature}</span>
            </motion.div>
          ))}
        </div>

        <a href="https://stockpilotai.com/" target="_blank" rel="noopener noreferrer">
          <Button className="w-full py-6 text-lg">
            Learn More
          </Button>
        </a>
      </div>
    </motion.div>
  );
}

export function Products() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Our Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge AI solutions designed to transform your business
          </p>
        </motion.div>

        <div className="flex justify-center">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}