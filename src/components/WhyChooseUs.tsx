import { motion } from 'framer-motion';
import { Rocket, Layout, RefreshCw, Heart, Zap } from 'lucide-react';

const reasons = [
  { text: 'Smooth Performance', icon: <Rocket className="w-4 h-4" /> },
  { text: 'Optimized UI', icon: <Layout className="w-4 h-4" /> },
  { text: 'Stable Updates', icon: <RefreshCw className="w-4 h-4" /> },
  { text: 'Friendly Support', icon: <Heart className="w-4 h-4" /> },
  { text: 'Fast Access Delivery', icon: <Zap className="w-4 h-4" /> },
];

export const WhyChooseUs = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-center">Why Choose Us?</h2>
      <div className="flex flex-wrap justify-center gap-2">
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs font-medium hover:bg-white/10 transition-colors"
          >
            {reason.icon}
            {reason.text}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
