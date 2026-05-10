import { motion } from 'framer-motion';
import { Maximize, Eye, ShieldCheck, Cpu } from 'lucide-react';

const features = [
  {
    title: 'Drone View',
    desc: 'Wider field of view (up to 10x) to see your enemies before they see you.',
    icon: <Maximize className="w-8 h-8 text-blue-400" />,
    badge: '10x Zoom'
  },
  {
    title: 'Stealth MapHack',
    desc: 'Track every enemy on the map without being detected by systems.',
    icon: <Eye className="w-8 h-8 text-blue-400" />,
    badge: 'Anti-Ban'
  },
  {
    title: 'Enemy Detector',
    desc: 'Visual indicators for hidden enemies in bushes and jungle.',
    icon: <ShieldCheck className="w-8 h-8 text-blue-400" />,
    badge: 'Safe'
  },
  {
    title: 'Automated Bot Menu',
    desc: 'Advanced automated features to assist your gameplay mechanics.',
    icon: <Cpu className="w-8 h-8 text-blue-400" />,
    badge: 'New'
  }
];

export const Features = () => {
  return (
    <div id="features" className="space-y-6 pt-8 scroll-mt-28">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">SCRIPT FEATURES</h2>
        <p className="text-sm text-blue-200/60">Dominate the battlefield with ease</p>
      </div>

      <div className="grid gap-4">
        {features.map((feat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex gap-4 items-start hover:bg-white/10 transition-colors"
          >
            <div className="p-3 bg-blue-500/10 rounded-2xl group-hover:scale-110 transition-transform">
              {feat.icon}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-lg">{feat.title}</h3>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full uppercase">
                  {feat.badge}
                </span>
              </div>
              <p className="text-sm text-white/60 leading-relaxed">
                {feat.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
