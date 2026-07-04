"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    question: "How long does delivery take?",
    answer:
      "Orders within Awka are typically delivered within 24 hours. Nationwide delivery across Nigeria usually takes 2-4 business days, depending on your location.",
  },
  {
    question: "Are your wigs beginner-friendly?",
    answer:
      "Yes! All our wigs are glueless-ready and designed to be easy to install, even if you've never worn a wig before. No salon visit required.",
  },
  {
    question: "Can I return or exchange a wig?",
    answer:
      "Due to the nature of hair products, we accept exchanges only for unworn, unaltered items within 3 days of delivery. Please contact us on WhatsApp before returning any item.",
  },
  {
    question: "How do I care for my wig?",
    answer:
      "We recommend washing with sulfate-free shampoo, air-drying when possible, and storing on a wig stand to maintain shape. Detailed care instructions are included with every order.",
  },
  {
    question: "Do you offer custom colors or lengths?",
    answer:
      "Yes, reach out to us on WhatsApp with your preferred color, length, and texture, and we'll let you know what's available or can be sourced for you.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-espresso/10 border-t border-b border-espresso/10">
      {FAQS.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={faq.question}>
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-center justify-between py-4 text-left"
            >
              <span className="font-medium text-espresso">{faq.question}</span>
              <ChevronDown
                size={20}
                className={`text-gold transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            {isOpen && (
              <p className="text-espresso/70 text-sm pb-4 leading-relaxed">
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
