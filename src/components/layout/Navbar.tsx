import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export function Navbar() {
  return (
    <nav className="fixed w-full bg-background/80 backdrop-blur-sm z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <Link to="/" className="flex items-center">
            <span className="text-xl font-bold">Essentur</span>
          </Link>

          <div className="flex items-center">
            <Button
              data-cal-link="alex-kazos/15min"
              data-cal-namespace="15min"
              data-cal-config='{"layout":"month_view"}'
              className="cursor-pointer"
            >
              Book a Call
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}