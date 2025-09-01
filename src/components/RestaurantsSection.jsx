import { FaChartLine, FaBullhorn, FaEnvelopeOpenText } from "react-icons/fa";
import { motion } from "framer-motion";

const features = [
  {
    icon: <FaChartLine className=&quot;text-3xl text-brand-primary&quot; />,
    title: &quot;Data Analysis Tools&quot;,
    description:
      &quot;Competitor pricing intelligence, dish ranking, sentiment analysis, and heatmaps in one dashboard.&quot;
  },
  {
    icon: <FaBullhorn className=&quot;text-3xl text-brand-primary&quot; />,
    title: &quot;AI Notifications and Campaigns&quot;,
    description:
      &quot;Smart recommendations and dynamic pricing to maximize engagement and revenue.&quot;
  },
  {
    icon: <FaEnvelopeOpenText className=&quot;text-3xl text-brand-primary&quot; />,
    title: &quot;Weekly Executive Reports&quot;,
    description:
      &quot;Stay informed of market movement, reviews, and trends right in your inbox.&quot;
  }
];

const RestaurantsSection = () => {
  return (
    <section className=&quot;py-20&quot;>
      <div className=&quot;max-w-7xl mx-auto px-4&quot;>
        <h3 className=&quot;text-3xl font-headline font-extrabold text-center text-brand-dark mb-12&quot;>
          For Restaurants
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

        <div className=&quot;text-center mt-14&quot;>
          <a
            href=&quot;https://wa.me/15551234567?text=I%20want%20the%20Pro%20Plan%20for%20SpyDishTest&quot;
            className=&quot;inline-block bg-brand-primary hover:bg-brand-accent transition-colors text-white font-bold px-10 py-4 rounded-md&quot;
            target=&quot;_blank&quot;
            rel=&quot;noreferrer&quot;
          >
            Subscribe to Pro Plan
          </a>
        </div>
      </div>
    </section>
  );
};

export default RestaurantsSection;
