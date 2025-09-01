import { motion } from "framer-motion";

const testimonials = [
  {
    name: &quot;Maria L.&quot;,
    quote:
      &quot;SpyDishTest helped me find amazing new restaurants in minutes. The recommendations were spot on.&quot;,
    avatar:
      &quot;https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=400&quot;
  },
  {
    name: &quot;Chef Antonio&quot;,
    quote:
      &quot;Our restaurant saw a 20 percent revenue boost after using the Pro Plan analytics. Indispensable.&quot;,
    avatar:
      &quot;https://images.pexels.com/photos/3771817/pexels-photo-3771817.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=400&quot;
  },
  {
    name: &quot;Brandon C.&quot;,
    quote:
      &quot;The weekly executive reports keep our team ahead of local competitors. Highly recommended.&quot;,
    avatar:
      &quot;https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=400&quot;
  }
];

const Testimonials = () => {
  return (
    <section className=&quot;py-20 bg-brand-bg&quot;>
      <div className=&quot;max-w-7xl mx-auto px-4&quot;>
        <h3 className=&quot;text-3xl font-headline font-extrabold text-center text-brand-dark mb-12&quot;>
          What People Are Saying
        </h3>
        <div className=&quot;grid gap-10 md:grid-cols-3&quot;>
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              className=&quot;bg-white rounded-lg shadow-md p-8 space-y-6&quot;
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <img src={t.avatar} alt={t.name} className=&quot;h-16 w-16 rounded-full mx-auto object-cover&quot; />
              <p className=&quot;text-brand-dark italic&quot;>&quot;{t.quote}&quot;</p>
              <p className=&quot;font-bold text-brand-primary text-center&quot;>{t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
