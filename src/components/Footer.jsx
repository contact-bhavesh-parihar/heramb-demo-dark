const footerServices = [
  "Orthopedic Physiotherapy",
  "Sports Rehabilitation",
  "Neurological Rehab",
  "Pre/Post Operative Care",
  "Pelvic Floor Therapy",
  "QRT-Assisted Therapy",
  "Chronic Pain Management",
  "Functional Recovery",
];

const quickLinks = [
  { label: "Home", target: "hero" },
  { label: "About", target: "about" },
  { label: "Services", target: "services" },
  { label: "Our Experts", target: "doctors" },
  { label: "Contact", target: "contact" },
];

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-clinic-card pt-20 pb-8 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-clinic-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Column 1 – Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full border-2 border-clinic-gold flex items-center justify-center">
                <span className="font-serif text-clinic-gold text-lg font-bold">
                  H
                </span>
              </div>
              <span className="font-serif text-clinic-gold text-xl tracking-wider font-semibold">
                HERAMB PHYSIOTHERAPY CLINIC
              </span>
            </div>
            <p className="text-clinic-muted text-sm leading-relaxed mb-4">
              Trusted physiotherapy and rehabilitation center in Dhanori-Lohegaon, Pune
            </p>
            <p className="text-clinic-muted/70 text-xs leading-relaxed">
              Led by Dr. Vishnu Mankar (PT), focused on evidence-based, patient-centric recovery.
            </p>
          </div>

          {/* Column 2 – Quick Links */}
          <div>
            <h4 className="text-clinic-gold text-xs tracking-[0.2em] uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.target}>
                  <button
                    onClick={() => scrollTo(link.target)}
                    className="text-clinic-muted text-sm hover:text-clinic-gold transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-[1px] bg-clinic-gold/30 group-hover:w-3 group-hover:bg-clinic-gold transition-all duration-300" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Services */}
          <div>
            <h4 className="text-clinic-gold text-xs tracking-[0.2em] uppercase mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {footerServices.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => scrollTo("services")}
                    className="text-clinic-muted text-sm hover:text-clinic-gold transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-[1px] bg-clinic-gold/30 group-hover:w-3 group-hover:bg-clinic-gold transition-all duration-300" />
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 – Contact */}
          <div>
            <h4 className="text-clinic-gold text-xs tracking-[0.2em] uppercase mb-6">
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <span className="text-clinic-gold flex-shrink-0 mt-0.5">📍</span>
                <p className="text-clinic-muted text-sm leading-relaxed">
                  Branch 1: 302, Goodwill Square, near Canara Bank, Dhanori, Pune - 411015
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-clinic-gold flex-shrink-0 mt-0.5">📍</span>
                <p className="text-clinic-muted text-sm leading-relaxed">
                  Branch 2: 202, Aaiji Dham, above SBI Bank, Porwal Road, Lohegaon-Dhanori, Pune - 411047
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-clinic-gold flex-shrink-0">📞</span>
                <a
                  href="tel:+919923733973"
                  className="text-clinic-muted text-sm hover:text-clinic-gold transition-colors duration-300"
                >
                  +91 99237 33973
                </a>
              </div>
              <div className="flex gap-3">
                <span className="text-clinic-gold flex-shrink-0">📞</span>
                <a
                  href="tel:+919404405236"
                  className="text-clinic-muted text-sm hover:text-clinic-gold transition-colors duration-300"
                >
                  +91 94044 05236
                </a>
              </div>
              <div className="flex gap-3">
                <span className="text-clinic-gold flex-shrink-0">💬</span>
                <a
                  href="https://wa.me/919923733973"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-clinic-muted text-sm hover:text-clinic-gold transition-colors duration-300"
                >
                  WhatsApp: +91 99237 33973
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-clinic-gold/10 pt-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex flex-col text-center lg:text-left">
              <p className="text-clinic-muted/60 text-xs">
                © {new Date().getFullYear()} Heramb Physiotherapy Clinic. All rights reserved.
              </p>
              <p className="text-clinic-gold/80 font-medium text-xs mt-1">
                Dr. Vishnu Mankar (PT) - BPTH | Physiotherapy Registration: PT/004030
              </p>
            </div>
            <p className="text-clinic-muted/40 text-xs text-center lg:text-right max-w-xl">
              Disclaimer: This website is for informational purposes only and
              does not substitute professional medical advice.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
