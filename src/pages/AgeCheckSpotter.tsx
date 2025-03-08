import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  Upload, 
  Scan, 
  Calculator,
  X
} from 'lucide-react';
import { CaseStudyHero } from '@/components/case-studies/CaseStudyHero';
import { CaseStudyMetrics } from '@/components/case-studies/CaseStudyMetrics';
import { NextSteps } from '@/components/case-studies/NextSteps';

export function AgeCheckSpotter() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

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
        <CaseStudyHero />

        <section className="py-24 bg-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold mb-8">The Challenge</h2>
              <p className="text-muted-foreground mb-8">
                If your business sells age-restricted products—whether it's alcohol, tobacco, or any adult product—you know the importance of making sure your customers are the right age. But how much time are you wasting on checking IDs manually?
              </p>
              <p className="text-muted-foreground mb-8">
                For most businesses, manually verifying someone's age takes time, creates long lines, and can lead to mistakes. These delays frustrate customers, and sometimes human error can get you into legal trouble.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4 bg-card p-6 rounded-xl border border-border">
                  <Clock className="h-6 w-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Manual ID checks slow you down</h3>
                    <p className="text-muted-foreground">Having your staff manually check IDs takes time and can annoy customers.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-card p-6 rounded-xl border border-border">
                  <AlertTriangle className="h-6 w-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Mistakes are easy to make</h3>
                    <p className="text-muted-foreground">Even the best employees can miss a fake ID, especially in busy settings.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-card p-6 rounded-xl border border-border">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Strict rules on age-restricted sales</h3>
                    <p className="text-muted-foreground">Legal requirements are serious, and fines for selling to underage customers can be damaging.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold mb-8">The Solution</h2>
              <p className="text-muted-foreground mb-8">
                At Essentur, we developed AgeCheck Spotter, a smart tool to help businesses automate age verification. It's an AI-driven system that's fast, accurate, and works with your existing setup.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-card p-6 rounded-xl border border-border">
                  <Upload className="h-8 w-8 text-accent mb-4" />
                  <h3 className="font-semibold mb-2">Easy ID Upload</h3>
                  <p className="text-sm text-muted-foreground">Customers can upload their ID right at checkout. No delays, no errors.</p>
                </div>

                <div className="bg-card p-6 rounded-xl border border-border">
                  <Scan className="h-8 w-8 text-accent mb-4" />
                  <h3 className="font-semibold mb-2">Fast Facial Recognition</h3>
                  <p className="text-sm text-muted-foreground">Matches the customer's ID with their face, ensuring authenticity.</p>
                </div>

                <div className="bg-card p-6 rounded-xl border border-border">
                  <Calculator className="h-8 w-8 text-accent mb-4" />
                  <h3 className="font-semibold mb-2">Automatic Age Calculation</h3>
                  <p className="text-sm text-muted-foreground">Instantly calculates age and verifies purchase eligibility.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold mb-8">Watch Our Demo</h2>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div style={{ position: 'relative', paddingBottom: '62.5%', height: 0 }}>
                  <iframe 
                    src="https://www.loom.com/embed/50b1fa76ca2a4eb084e62d4069d7c985?sid=52cad8e7-e688-4023-a9e6-775ccc59eede" 
                    frameBorder="0" 
                    allowFullScreen 
                    loading="lazy"
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                  ></iframe>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <NextSteps />
        <CaseStudyMetrics />
      </main>
    </div>
  );
}