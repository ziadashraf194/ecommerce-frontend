const Footer = () => {
  return (
    <footer className="w-full bg-surface-container-lowest dark:bg-on-surface border-t border-outline-variant/20">
      <div className="flex flex-col md:flex-row justify-between items-center px-margin-desktop py-2xl gap-lg max-w-7xl mx-auto">
        <div className="font-display-lg text-display-lg tracking-tighter text-on-surface dark:text-inverse-on-surface">
          AURA
        </div>
        <div className="flex flex-wrap justify-center gap-xl">
          <a
            className="font-label-md text-label-md text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-inverse-primary transition-all"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-inverse-primary transition-all"
            href="#"
          >
            Terms of Service
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-inverse-primary transition-all"
            href="#"
          >
            Shipping &amp; Returns
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-inverse-primary transition-all"
            href="#"
          >
            Contact
          </a>
        </div>
        <p className="font-label-md text-label-md text-on-surface-variant dark:text-outline opacity-80">
          © 2024 AURA Minimalist Est. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;