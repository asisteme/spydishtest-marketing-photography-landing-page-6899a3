import { FaWhatsapp } from "react-icons/fa";

const Header = () => {
  return (
    <header className="relative bg-brand-dark text-white">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=1600)',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="https://storage.googleapis.com/tapthetable/assets/1406217/inbox/1000860753445699232/logo_spydish.png"
            alt="SpyDishTest logo"
            className="h-10 w-10 object-contain"
          />
          <h1 className="font-headline font-extrabold text-2xl text-brand-primary">
            SpyDishTest
          </h1>
        </div>
        <a
          href="https://wa.me/15551234567?text=I%20want%20to%20start%20with%20SpyDishTest"
          className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-accent transition-colors px-5 py-2 rounded-md font-semibold"
          target="_blank"
          rel="noreferrer"
        >
          <FaWhatsapp className="text-2xl" />
          Start Now
        </a>
      </div>
    </header>
  );
};

export default Header;
