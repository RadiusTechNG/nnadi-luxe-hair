/* eslint-disable @typescript-eslint/no-unused-vars */
import Link from "next/link";
import Image from "next/image";
import { Phone, Truck } from "lucide-react";

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-cream mt-20">
      {/* Delivery banner */}
      <div className="border-b border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-center gap-2 text-sm text-gold-light">
          <Truck size={18} />
          <span>
            Delivering from Awka, Anambra State to customers nationwide
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8 items-start">
        {/* Brand */}
        <div>
          <div className="w-40 h-14 overflow-hidden rounded-md mb-3">
            <Image
              src="/logo1-trimmed.png"
              alt="Nnadi Luxe Hair"
              width={200}
              height={80}
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-cream/70 text-sm font-bold">Crown Your Confidence.</p>
        </div>
        {/* Contact */}
        <div>
          <h4 className="font-medium text-gold mb-3">Contact</h4>
          <a
            href="tel:+2349068738204"
            className="flex items-center gap-2 text-cream/80 hover:text-gold transition-colors text-sm"
          >
            <Phone size={16} />
            0906 873 8204
          </a>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-medium text-gold mb-3">Follow Us</h4>
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/nnadiluxehair"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-cream/80 hover:text-gold transition-colors"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://www.tiktok.com/@nnadi.luxe.hair"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="text-cream/80 hover:text-gold transition-colors"
            >
              <TikTokIcon />
            </a>
            <a
              href="https://web.facebook.com/profile.php?id=61581998417076"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-cream/80 hover:text-gold transition-colors"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10 py-6">
        <p className="text-center text-cream/50 text-sm">
          © {year} Nnadi Luxe Hair. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
