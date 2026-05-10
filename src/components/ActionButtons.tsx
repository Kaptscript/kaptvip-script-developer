import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, MessageCircle, Info } from 'lucide-react';

const FacebookIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    width="20" 
    height="20" 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const buttons = [
  {
    title: 'Buy Premium Script',
    icon: <ShoppingCart className="w-5 h-5" />,
    url: 'https://t.me/kaptvip',
    color: 'bg-white text-blue-900',
  },
  {
    title: 'Telegram Channel',
    icon: <MessageCircle className="w-5 h-5" />,
    url: 'https://t.me/kaptvipv1',
    color: 'bg-blue-600/30 backdrop-blur-md border border-white/20 text-white',
  },
  {
    title: 'Facebook Page',
    icon: <FacebookIcon />,
    url: 'https://www.facebook.com/profile.php?id=61586962211234',
    color: 'bg-blue-600/30 backdrop-blur-md border border-white/20 text-white',
  },
  {
    title: 'Premium Script Info',
    icon: <Info className="w-5 h-5" />,
    url: '#features',
    color: 'bg-blue-600/30 backdrop-blur-md border border-white/20 text-white',
    scroll: true
  }
];

export const ActionButtons = () => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, scroll?: boolean) => {
    if (scroll) {
      e.preventDefault();
      document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {buttons.map((btn, index) => (
        <motion.a
          key={index}
          href={btn.url}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          onClick={(e) => handleClick(e, btn.scroll)}
          target={btn.url.startsWith('http') ? "_blank" : "_self"}
          rel="noopener noreferrer"
          className={`
            group flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-bold transition-all duration-300
            hover:scale-105 active:scale-95 shadow-xl
            ${btn.color}
            ${index === 0 ? 'ring-2 ring-white/50 animate-shimmer bg-gradient-to-r from-white via-blue-50 to-white bg-[length:200%_100%]' : ''}
          `}
        >
          {btn.icon}
          {btn.title}
        </motion.a>
      ))}
    </div>
  );
};
