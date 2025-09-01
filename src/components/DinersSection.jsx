import { FaSearchLocation, FaUtensils, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const features = [
  {
    icon: <FaSearchLocation className=&quot;text-3xl text-brand-primary&quot; />,
    title: &quot;Explore Restaurants&quot;,
    description:
      &quot;Find the perfect spot based on your taste and location preferences.&quot;
  },
  {
    icon: <FaUtensils className=&quot;text-3xl text-brand-primary&quot; />,
    title: &quot;Discover Featured Dishes&quot;,
    description:
      &quot;Stay updated on trending dishes and exclusive menus in your area.&quot;
  },
  {
    icon: <FaStar className=&quot;text-3xl text-brand-primary&quot; />,
    title: &quot;Access Reviews&quot;,
    description:
      &quot;Read genuine feedback, rankings, and popularity analyses to guide your choices.&quot;
  }
];

const DinersSection = () => {
  return (
    <section id=&quot;benefits&quot; className=&quot;py-20 bg-brand-bg&quot;>
      <div className=&quot;max-w-7xl mx-auto px-4&quot;>
        <h3 className=&quot;text-3xl font-headline font-extrabold text-center text-brand-dark mb-12&quot;>
          For Diners
        </h3>
        <div className=&quot;grid gap-10 md:grid-cols-3&quot;>
          {features.map((f, idx) => (
            <motion.div
              key={idx}
              className=&quot;bg-white shadow-lg rounded-lg p-8 text-center space-y-4&quot;
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <div className=&quot;flex justify-center&quot;>{f.icon}</div>
              <h4 className=&quot;text-xl font-bold text-brand-dark&quot;>{f.title}</h4>
              <p className=&quot;text-brand-dark/80&quot;>{f.description}</p>
            </motion.div>
          ))}
        </div>

        <div className=&quot;mt-16 flex justify-center&quot;>
          <img
            src=&quot;https://images.pexels.com/photos/1600727/pexels-photo-1600727.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1200&quot;
            alt=&quot;Chat demo&quot;
            className=&quot;rounded-lg shadow-2xl w-full max-w-2xl&quot;
          />
        </div>
      </div>
    </section>
  );
};

export default DinersSection;
