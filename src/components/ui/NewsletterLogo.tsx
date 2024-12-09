import { motion } from 'framer-motion';

interface NewsletterLogoProps {
  logo: string;
  title: string;
  accentColor: string;
}

export function NewsletterLogo({ logo, title, accentColor }: NewsletterLogoProps) {
  return (
    <div className="relative w-20 h-20">
      <motion.div 
        className={`absolute inset-0 rounded-full ${accentColor} opacity-20`}
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      <div className={`w-full h-full rounded-full p-0.5 ${accentColor}`}>
        <div className="w-full h-full rounded-full bg-black/20 p-3 backdrop-blur-sm">
          <img
            src={logo}
            alt={`${title} logo`}
            className="w-full h-full object-contain rounded-full"
          />
        </div>
      </div>
    </div>
  );
}