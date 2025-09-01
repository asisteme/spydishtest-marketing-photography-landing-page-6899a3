import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className=&quot;relative overflow-hidden&quot;>
      <div className=&quot;absolute inset-0&quot; style={{ backgroundImage: &#39;linear-gradient(135deg,#4c4c96 0%,#323261 100%)&#39; }} />
      <div className=&quot;relative z-10 max-w-7xl mx-auto px-6 py-24 text-center text-white&quot;>
        <motion.h2
          className=&quot;font-headline text-4xl sm:text-5xl font-extrabold leading-tight mb-6&quot;
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          An Innovative Solution for Restaurants and Diners
        </motion.h2>
        <p className=&quot;max-w-3xl mx-auto text-lg sm:text-xl mb-10&quot;>
          SpyDishTest is an intelligent WhatsApp bot that connects diners with restaurants while optimizing restaurant management.
        </p>
        <motion.a
          href=&quot;#benefits&quot;
          className=&quot;inline-block bg-brand-accent hover:bg-orange-500 text-brand-dark font-bold px-8 py-3 rounded-md&quot;
          whileHover={{ scale: 1.05 }}
        >
          Learn More
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;
