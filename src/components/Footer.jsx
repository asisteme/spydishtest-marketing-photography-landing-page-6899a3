import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white py-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-center md:text-left">
          © {new Date().getFullYear()} SpyDishTest. All rights reserved.
        </p>
        <div className="flex gap-6 text-xl">
          <a href="#" className="hover:text-brand-accent">
            <FaFacebookF />
          </a>
          <a href="#" className="hover:text-brand-accent">
            <FaInstagram />
          </a>
          <a href="#" className="hover:text-brand-accent">
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
