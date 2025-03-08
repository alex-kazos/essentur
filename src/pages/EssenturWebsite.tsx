import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { 
  Zap, 
  Database,
  Blocks,
  Paintbrush,
  Laptop,
  X
} from 'lucide-react';

export function EssenturWebsite() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  const handleGoBack = () => {
    navigate(-1); // Navigate back to previous page
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* X Button at the top right */}
      <div className="fixed top-4 right-4 z-50">
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-2 rounded-full bg-black/70 backdrop-blur-sm border border-border hover:bg-black text-white shadow-lg"
          onClick={handleGoBack}
          aria-label="Close article"
        >
          <X className="h-5 w-5" />
        </motion.button>
      </div>
      
      <main className="pt-16">
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-black">
            <motion.div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.2) 0%, transparent 50%)`
              }}
            />
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Website</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
                As an AI-first product studio, we applied our expertise to create our own website, powered by a custom CMS designed and maintained entirely in-house.
              </p>

              <div className="flex flex-wrap justify-center gap-8">
                <div className="flex items-center gap-2">
                  <Blocks className="h-5 w-5 text-accent" />
                  <span>Custom CMS</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-accent" />
                  <span>Real-time Updates</span>
                </div>
                <div className="flex items-center gap-2">
                  <Paintbrush className="h-5 w-5 text-accent" />
                  <span>Modern Design</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="aspect-video rounded-xl overflow-hidden border border-border"
            >
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80"
                alt="Essentur Website Interface"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="mb-16"
            >
              <h2 className="text-3xl font-bold mb-8">The Challenge</h2>
              <p className="text-muted-foreground mb-8">
                Creating a website that effectively showcases our AI-first approach while maintaining full control over customization and content management presented unique challenges. Traditional CMS solutions often lack the flexibility needed for real-time updates and seamless integration with our AI tools.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card p-6 rounded-xl border border-border">
                  <h3 className="font-semibold mb-4">Content Management</h3>
                  <p className="text-sm text-muted-foreground">
                    Traditional CMS platforms didn't offer the flexibility we needed for real-time updates and AI integration.
                  </p>
                </div>

                <div className="bg-card p-6 rounded-xl border border-border">
                  <h3 className="font-semibold mb-4">Performance</h3>
                  <p className="text-sm text-muted-foreground">
                    Balancing rich interactivity with fast load times and smooth animations required careful optimization.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="mb-16"
            >
              <h2 className="text-3xl font-bold mb-8">Our Solution</h2>
              <div className="space-y-8">
                <div className="bg-card p-6 rounded-xl border border-border">
                  <Database className="h-8 w-8 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-4">Custom CMS</h3>
                  <p className="text-muted-foreground mb-6">
                    We built a custom CMS that integrates seamlessly with our tech stack, allowing for real-time content updates and AI-powered features.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                      <span className="text-sm">Real-time content synchronization</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                      <span className="text-sm">Built-in version control</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                      <span className="text-sm">AI-powered content suggestions</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-card p-6 rounded-xl border border-border">
                  <Laptop className="h-8 w-8 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-4">Modern Tech Stack</h3>
                  <p className="text-muted-foreground mb-6">
                    We leveraged cutting-edge technologies to create a fast, responsive, and maintainable website.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Frontend</h4>
                      <ul className="space-y-2">
                        <li className="text-sm text-muted-foreground">React + TypeScript</li>
                        <li className="text-sm text-muted-foreground">Tailwind CSS</li>
                        <li className="text-sm text-muted-foreground">Framer Motion</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Backend</h4>
                      <ul className="space-y-2">
                        <li className="text-sm text-muted-foreground">Supabase</li>
                        <li className="text-sm text-muted-foreground">Edge Functions</li>
                        <li className="text-sm text-muted-foreground">Real-time subscriptions</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}