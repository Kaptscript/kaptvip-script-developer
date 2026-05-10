import { motion } from 'framer-motion';

export const Hero = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center text-center space-y-4"
    >
      <div className="relative">
        <div className="w-32 h-32 rounded-full border-4 border-white/20 overflow-hidden shadow-2xl glass-effect">
          <img 
            src="/logo.png" 
            alt="KAPTVIP LOGO" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute -bottom-2 right-0 bg-green-500 text-[10px] font-bold px-2 py-1 rounded-full border-2 border-white animate-pulse">
          🟢 24/7 ONLINE SUPPORT
        </div>
      </div>

      <div className="space-y-1">
        <h1 className="text-3xl font-black tracking-tighter sm:text-4xl flex items-center justify-center gap-2">
          KAPTVIP SCRIPT DEVELOPER
          <svg className="w-6 h-6 text-blue-400 fill-current" viewBox="0 0 24 24">
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l1.4-1.4 2.7 2.7 5.9-5.9 1.4 1.4-7.3 7.3z"/>
          </svg>
        </h1>
        <div className="flex justify-center gap-4 text-sm font-medium text-blue-100/80">
          <span>BEGIE</span>
          <span>•</span>
          <span>CAHAPONON</span>
        </div>
        <p className="text-lg font-semibold text-blue-200">
          Premium Script for Mobile Legends
        </p>
      </div>
    </motion.div>
  );
};
