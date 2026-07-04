"use client";

import { useState, FormEvent } from "react";
import { buildContactFormLink } from "@/lib/whatsapp";
import FAQAccordion from "@/components/contact/FAQAccordion";
import { Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const link = buildContactFormLink(formData);
    window.open(link, "_blank");
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-heading text-4xl text-espresso mb-10 text-center">
        Get In Touch
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Contact form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm text-espresso/70 mb-1">Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-espresso/20 rounded-md px-4 py-3 bg-white text-espresso"
            />
          </div>
          <div>
            <label className="block text-sm text-espresso/70 mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-espresso/20 rounded-md px-4 py-3 bg-white text-espresso"
            />
          </div>
          <div>
            <label className="block text-sm text-espresso/70 mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-espresso/20 rounded-md px-4 py-3 bg-white text-espresso"
            />
          </div>
          <div>
            <label className="block text-sm text-espresso/70 mb-1">
              Message
            </label>
            <textarea
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-espresso/20 rounded-md px-4 py-3 bg-white text-espresso"
            />
          </div>
          <button
            type="submit"
            className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium py-4 rounded-md transition-colors"
          >
            Send via WhatsApp
          </button>
        </form>

        {/* Contact info + map */}
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-3">
            <MapPin className="text-gold flex-shrink-0 mt-1" size={20} />
            <p className="text-espresso/80">
              Government House, opposite Candles Restaurant, Diamond Plaza,
              Commissioners Quarters, Agu Awka, Anambra 420112
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="text-gold flex-shrink-0" size={20} />
            <a
              href="tel:+2349068738204"
              className="text-espresso/80 hover:text-gold"
            >
              0906 873 8204
            </a>
          </div>

          <div className="w-full aspect-video rounded-lg overflow-hidden">
            <iframe
              title="Nnadi Luxe Hair location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5608.924146428883!2d7.099281064799211!3d6.249457909497354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104383006a467851%3A0xbf6da2e107b9a2a!2sNnadi%20Luxe%20Hair!5e0!3m2!1sen!2sng!4v1783186919586!5m2!1sen!2sng"
            />
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div>
        <h2 className="font-heading text-3xl text-espresso mb-6 text-center">
          Frequently Asked Questions
        </h2>
        <FAQAccordion />
      </div>
    </div>
  );
}
