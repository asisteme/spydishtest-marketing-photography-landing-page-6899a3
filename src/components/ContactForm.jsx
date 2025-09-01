import { useState } from "react";

const ContactForm = () => {
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sent");
    e.target.reset();
  };

  return (
    <section className="py-20">
      <div className="max-w-xl mx-auto px-4">
        <h3 className="text-3xl font-headline font-extrabold text-center text-brand-dark mb-8">
          Get in Touch
        </h3>
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-lg p-8 space-y-6"
          action="mailto:dasdas@gmail.com"
          method="post"
          encType="text/plain"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-brand-dark"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="mt-1 block w-full rounded-md border-brand-primary focus:border-brand-accent focus:ring-brand-accent"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-brand-dark"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 block w-full rounded-md border-brand-primary focus:border-brand-accent focus:ring-brand-accent"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-brand-dark"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              required
              className="mt-1 block w-full rounded-md border-brand-primary focus:border-brand-accent focus:ring-brand-accent"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-brand-primary hover:bg-brand-accent transition-colors text-white font-bold py-3 rounded-md"
          >
            {status === "sent" ? "Message Sent" : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
