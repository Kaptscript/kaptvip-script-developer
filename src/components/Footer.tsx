import { MessageCircle } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="pt-8 pb-4 text-center space-y-4">
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      <div className="flex flex-col items-center gap-4">
        <a 
          href="https://t.me/kaptvipv1" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-blue-300 hover:text-white transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Join Telegram Channel
        </a>
        
        <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">
          © 2026 KAPTVIP SCRIPT DEVELOPER
        </p>
      </div>
    </footer>
  );
};
