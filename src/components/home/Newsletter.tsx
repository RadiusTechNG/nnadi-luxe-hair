"use client";

import { useState, FormEvent } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <section className="bg-ivory py-16">
      <div className="max-w-xl mx-auto px-4 text-center">
        <h2 className="font-heading text-2xl text-espresso mb-2">
          Stay in the Loop
        </h2>
        <p className="text-espresso/70 mb-6">
          Be the first to know about new arrivals and exclusive offers.
        </p>

        {submitted ? (
          <p className="text-gold font-medium">
            Thanks, we&apos;ll be in touch! 💛
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 border border-espresso/20 rounded-md px-4 py-3 text-espresso bg-white"
            />
            <button
              type="submit"
              className="bg-gold hover:bg-gold-light text-espresso font-medium px-6 py-3 rounded-md transition-colors"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
