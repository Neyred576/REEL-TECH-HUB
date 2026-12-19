import { MessageSquare } from "lucide-react";
import reelLogo from "@/assets/reel-logo.png";

const divisions = [
  { label: "REEL Tech Hub", href: "https://reeltech.reelholding.com.ng" },
  { label: "REEL Auto Centre", href: "https://reelauto.reelholding.com.ng" },
  { label: "REEL Properties", href: "https://reelproperties.reelholding.com.ng" },
  { label: "REEL Global Palace", href: "https://reelglobal.reelholding.com.ng" },
  { label: "Meet Our Team", href: "https://reelholding.com.ng/leadership.html" },
];

const quickLinks = [
  { label: "Tech Solutions", href: "/#solutions" },
  { label: "Hardware Catalog", href: "/shop" },
  { label: "Shopping Cart", href: "/cart" },
  { label: "Market Insights", href: "https://reelholding.com.ng/blog.html" },
  { label: "Contact REEL", href: "https://reelholding.com.ng/contact.html" },
];

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/reelholding/" },
  { label: "TikTok", href: "https://www.tiktok.com/@reelholding/" },
  { label: "X (Twitter)", href: "https://x.com/ReelHolding" },
  { label: "Facebook", href: "https://web.facebook.com/ReelHolding/" },
  { label: "YouTube", href: "https://www.youtube.com/@ReelHolding" },
];

const Footer = () => {
  return (
    <footer className="bg-black border-t border-amber-500/20 px-6 lg:px-12 pt-14 sm:pt-16 pb-20 lg:pb-14 font-['Outfit',sans-serif]">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 sm:pb-16 border-b border-neutral-900">
          {/* Brand Info */}
          <div className="sm:col-span-3 lg:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-5">
              <a
                href="https://reelholding.com.ng/"
                title="Royalty Executive Empire Main Website"
                className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400/20 to-black p-1.5 border border-amber-400/40 flex items-center justify-center shrink-0 hover:border-amber-300 transition-colors"
              >
                <img
                  src={reelLogo}
                  alt="REEL Tech Hub"
                  className="w-full h-full object-contain filter drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]"
                />
              </a>
              <a href="/" className="group">
                <h3 className="font-['Bebas_Neue',sans-serif] tracking-[0.2em] text-xl text-white uppercase group-hover:text-amber-200 transition-colors">
                  REEL <span className="text-amber-400">Tech Hub</span>
                </h3>
                <p className="text-[10px] tracking-[0.25em] text-amber-200/60 uppercase font-light">
                  A Royalty Executive Empire Limited Division
                </p>
              </a>
            </div>

            <p className="font-['Outfit',sans-serif] text-neutral-400 text-sm leading-relaxed max-w-sm mb-6">
              Enterprise digital transformation, smart IT infrastructure, clean portable power systems, and commercial-grade hardware procurement across Africa.
            </p>

            <a
              href="https://whatsapp.com/channel/0029Vb8f98uFsn0ZxQtIix05"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 hover:text-white hover:bg-emerald-900/60 text-xs uppercase tracking-wider font-['Outfit',sans-serif] font-semibold transition-all"
            >
              <MessageSquare size={14} />
              <span>Join REEL WhatsApp Channel</span>
            </a>

            {/* Direct Contact Details */}
            <div className="space-y-2 mt-5 text-xs text-neutral-400 font-['Outfit',sans-serif]">
              <p className="flex items-baseline gap-2 flex-wrap">
                <span className="text-amber-400 font-semibold uppercase text-[10px] tracking-wider">Email:</span>
                <a href="mailto:royaltyexecutiveempire@gmail.com" className="text-white hover:text-amber-400 transition-colors break-all sm:break-normal">
                  royaltyexecutiveempire@gmail.com
                </a>
              </p>
              <p className="flex items-baseline gap-2 flex-wrap">
                <span className="text-amber-400 font-semibold uppercase text-[10px] tracking-wider">CALL US (NIG):</span>
                <a href="tel:+2348067029444" className="text-white hover:text-amber-400 transition-colors">+234 806 702 9444</a>
                <span>|</span>
                <a href="tel:+2348111166543" className="text-white hover:text-amber-400 transition-colors">+234 811 116 6543</a>
              </p>
              <p className="flex items-baseline gap-2 flex-wrap">
                <span className="text-amber-400 font-semibold uppercase text-[10px] tracking-wider">CALL US (UAE):</span>
                <a href="tel:+971561347581" className="text-white hover:text-amber-400 transition-colors">+971 561 347 581</a>
              </p>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                <strong className="text-neutral-300">Head Office:</strong> Plaza 30, Alatishe, Along Lekki&ndash;Epe Expressway, Ibeju-Lekki, Lagos
                <br />
                <strong className="text-neutral-300">Branch:</strong> Electra Street, Abu Dhabi, UAE
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-['Bebas_Neue',sans-serif] text-amber-400 text-sm tracking-[0.2em] uppercase mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3 font-['Outfit',sans-serif] text-xs uppercase tracking-wider">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-neutral-400 hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* REEL Group Divisions */}
          <div className="lg:col-span-3">
            <h4 className="font-['Bebas_Neue',sans-serif] text-amber-400 text-sm tracking-[0.2em] uppercase mb-5">
              REEL Group Divisions
            </h4>
            <ul className="space-y-3 font-['Outfit',sans-serif] text-xs uppercase tracking-wider">
              {divisions.map((div) => (
                <li key={div.label}>
                  <a
                    href={div.href}
                    className="text-neutral-400 hover:text-amber-400 transition-colors flex items-center gap-1.5"
                  >
                    <span>{div.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect / Socials */}
          <div className="lg:col-span-2">
            <h4 className="font-['Bebas_Neue',sans-serif] text-amber-400 text-sm tracking-[0.2em] uppercase mb-5">
              Connect
            </h4>
            <ul className="space-y-3 font-['Outfit',sans-serif] text-xs uppercase tracking-wider">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-400 hover:text-amber-400 transition-colors"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-['Outfit',sans-serif] text-neutral-500 text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} REEL Tech Hub &mdash; Royalty Executive Empire Limited. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 sm:gap-6 items-center justify-center">
            <a href="https://reelholding.com.ng/privacy.html" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
              Privacy Policy
            </a>
            <a href="https://reelholding.com.ng/terms.html" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
              Terms of Service
            </a>
            <a href="https://reelholding.com.ng/cookies.html" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
