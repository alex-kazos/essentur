import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Button } from '../ui/Button';
import { products } from '../../data/products';
import type { Product } from '../../types';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (status === 'success') {
      timeoutId = setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    try {
      console.log('Attempting to save email:', email);
      const docRef = await addDoc(collection(db, 'waitlist'), {
        email,
        createdAt: new Date().toISOString(),
        source: 'essentur-site'
      });
      console.log('Document written with ID:', docRef.id);
      setStatus('success');
      setMessage('You have been added to the waitlist!');
      setEmail('');
    } catch (error) {
      console.error('Error saving to Firestore:', error);
      setStatus('error');
      setMessage(`Error: ${error.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex-1">
      <div className="relative flex flex-col sm:flex-row items-center bg-[#1A1F2B] rounded-xl border border-gray-800 p-2 sm:p-0">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Join our Waitlist to get for 50% off!"
          className="w-full px-4 py-3 sm:py-0 bg-transparent text-white placeholder-gray-400 focus:outline-none text-base sm:h-[58px]"
          disabled={status === 'loading' || status === 'success'}
        />
        <button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className="w-full sm:w-auto mt-2 sm:mt-0 px-7 py-3 sm:absolute sm:right-1.5 sm:top-1.5 sm:bottom-1.5 rounded-xl bg-white hover:bg-gray-100 text-black text-base font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
        >
          {status === 'loading' ? 'Joining...' : status === 'success' ? 'Joined!' : 'Waitlist'}
        </button>
      </div>
      {message && (
        <p className={`mt-2 text-sm ${status === 'error' ? 'text-red-400' : 'text-green-400'}`}>
          {message}
        </p>
      )}
    </form>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-gray-800 overflow-hidden max-w-xl w-full hover:border-gray-700 transition-colors"
        style={{ backgroundColor: '#1D2834' }}
      >
        <div className="p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-8 mb-12">
            <h3 className="text-2xl font-bold">{product.name}</h3>
            <div className="flex flex-wrap gap-2">
              {Array.isArray(product.industry) ? (
                product.industry.map((tag) => (
                  <span key={tag} className="px-4 py-1.5 text-sm font-medium bg-accent/10 text-purple-400 rounded-full">
                    {tag}
                  </span>
                ))
              ) : (
                <span className="px-4 py-1.5 text-sm font-medium bg-accent/10 text-purple-400 rounded-full">
                  {product.industry}
                </span>
              )}
            </div>
          </div>

          <div className="mb-12">
            <img
              src="/stockpilot.png"
              alt={product.name}
              className="w-full rounded-xl shadow-lg"
            />
          </div>

          <Button
            className="w-full py-6 text-lg font-semibold bg-white"
            onClick={() => setIsModalOpen(true)}
          >
            Learn More
          </Button>
        </div>
      </motion.div>

      <ProductModal
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}

function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="max-w-5xl w-full rounded-2xl overflow-hidden relative max-h-[90vh] overflow-y-auto scrollbar-hide"
        style={{ backgroundColor: '#1D2834' }}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 hover:bg-white/10 rounded-full transition-colors z-10"
        >
          <XMarkIcon className="h-6 w-6 text-gray-400" />
        </button>

        <div className="p-4 sm:p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-8 mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">{product.name}</h2>
                <div className="flex flex-wrap gap-2">
                  {Array.isArray(product.industry) ? (
                    product.industry.map((tag) => (
                      <span key={tag} className="px-4 py-1.5 text-sm font-medium bg-accent/10 text-purple-400 rounded-full">
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="px-4 py-1.5 text-sm font-medium bg-accent/10 text-purple-400 rounded-full">
                      {product.industry}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl md:text-2xl font-semibold mb-4">Key Features</h3>
                <div className="space-y-4">
                  {[
                    "User-Friendly Dashboard – Insights, no learning curve.",
                    "AI Search – Type a question, get instant insights.",
                    "Profit Optimization – Spot hidden revenue opportunities.",
                    "Demand Forecasting – Predict trends, stay ahead.",
                    "1-click Integration – Connect your POS and e-Commerce."
                  ].map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <img
                src="/stockpilot.png"
                alt={product.name}
                className="w-full rounded-xl shadow-lg"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {product.analytics.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="p-4 rounded-xl bg-black/20">
                    <Icon className="h-6 w-6 text-purple-400 mb-2" />
                    <div className="font-bold text-xl">{value}</div>
                    <div className="text-sm text-gray-400">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 md:mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <WaitlistForm />
              <a 
                href="https://stockpilotai.com" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button className="w-full h-[58px] text-lg font-semibold bg-white hover:bg-gray-100">
                  Go to Website
                </Button>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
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
          <h2 className="text-5xl font-bold mb-4">Our Products</h2>
          {/*<p className="text-gray-400 max-w-2xl mx-auto text-lg">*/}
          {/*  Cutting-edge AI solutions designed to transform your business*/}
          {/*</p>*/}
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