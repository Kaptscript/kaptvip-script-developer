import { motion } from 'framer-motion';

const plans = [
  {
    name: '6 Days Access',
    price: '₱100',
    conversions: [
      { currency: 'USD', value: '$1.80' },
      { currency: 'IDR', value: '28k' },
      { currency: 'MYR', value: '8.5' },
      { currency: 'SGD', value: '2.5' }
    ]
  },
  {
    name: '1 Month Access',
    price: '₱200',
    highlight: true,
    conversions: [
      { currency: 'USD', value: '$3.60' },
      { currency: 'IDR', value: '56k' },
      { currency: 'MYR', value: '17' },
      { currency: 'SGD', value: '5' }
    ]
  },
  {
    name: 'Lifetime Access',
    price: '₱300',
    conversions: [
      { currency: 'USD', value: '$5.40' },
      { currency: 'IDR', value: '84k' },
      { currency: 'MYR', value: '25' },
      { currency: 'SGD', value: '7.5' }
    ]
  }
];

export const Pricing = () => {
  return (
    <div id="pricing" className="space-y-6 scroll-mt-28">
      <h2 className="text-2xl font-bold text-center">Pricing Plans</h2>
      <div className="grid gap-4">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className={`
              relative p-6 rounded-3xl border transition-all duration-300
              ${plan.highlight 
                ? 'bg-white/15 border-white/30 shadow-[0_0_20px_rgba(65,105,225,0.4)] scale-105 z-10' 
                : 'bg-white/5 border-white/10 hover:bg-white/10 shadow-xl'}
              backdrop-blur-xl
            `}
          >
            {plan.highlight && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-blue-900 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Best Seller
              </div>
            )}
            
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold opacity-80">{plan.name}</span>
              <span className="text-3xl font-black">{plan.price}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {plan.conversions.map((conv, i) => (
                <div 
                  key={i} 
                  className="bg-white/10 px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1"
                >
                  <span className="opacity-60">{conv.currency}</span>
                  <span>{conv.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
