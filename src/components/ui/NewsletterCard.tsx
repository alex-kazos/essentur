import { motion } from 'framer-motion';
import { ArrowRight, Clock, ArrowUpRight } from 'lucide-react';
import { Button } from './Button';
import { NewsletterLogo } from './NewsletterLogo';
import type { Newsletter } from '@/types';

interface NewsletterCardProps {
  newsletter: Newsletter;
}

export function NewsletterCard({ newsletter }: NewsletterCardProps) {
  const handleReadMore = () => {
    window.open(newsletter.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className={`bg-gradient-to-br ${newsletter.theme.gradient} backdrop-blur-sm rounded-xl border border-border group hover:border-accent/50 transition-all p-8`}
    >
      <div className="flex items-start gap-6 mb-8">
        <NewsletterLogo 
          logo={newsletter.logo}
          title={newsletter.title}
          accentColor={newsletter.theme.accent}
        />
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-2">{newsletter.title}</h3>
          <div className="flex items-center gap-3">
            <img
              src={newsletter.author.avatar}
              alt={newsletter.author.name}
              className="w-6 h-6 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-medium">{newsletter.author.name}</p>
              <p className="text-sm text-muted-foreground">{newsletter.author.role}</p>
            </div>
          </div>
        </div>
      </div>

      <p className="text-muted-foreground mb-8">{newsletter.description}</p>

      <div className="flex flex-wrap gap-2 mb-8">
        {newsletter.topics.map((topic, index) => (
          <motion.div
            key={topic.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/20 ${newsletter.theme.accent}`}
          >
            <topic.icon className="h-4 w-4" />
            <span className="text-sm font-medium">{topic.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="space-y-4 mb-8">
        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Latest Insights</h4>
        {newsletter.recentPosts.map((post) => (
          <motion.div
            key={post.title}
            whileHover={{ x: 4 }}
            className="group/post cursor-pointer hover:bg-black/20 rounded-lg p-4 transition-all relative"
            onClick={handleReadMore}
          >
            <div className="absolute right-4 top-4 opacity-0 group-hover/post:opacity-100 transition-opacity">
              <ArrowUpRight className={`h-4 w-4 ${newsletter.theme.accent}`} />
            </div>
            <h5 className={`font-medium mb-2 pr-8 ${newsletter.theme.hover} transition-colors line-clamp-2`}>
              {post.title}
            </h5>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>{post.date}</span>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Button 
        onClick={handleReadMore}
        className="w-full group"
        aria-label={`Read more articles from ${newsletter.title}`}
      >
        Read More
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Button>
    </motion.div>
  );
}