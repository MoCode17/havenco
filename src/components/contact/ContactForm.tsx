"use client";

import { useState } from "react";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const interestOptions = [
  "Buying a Property",
  "Selling a Property",
  "Investment Advisory",
  "General Enquiry",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [interest, setInterest] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-16">
        <p className="font-heading text-3xl text-silk mb-3">Message Received</p>
        <p className="text-mist text-sm">
          A member of our team will be in touch within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input label="First Name" placeholder="John" required />
        <Input label="Last Name" placeholder="Doe" required />
      </div>
      <Input label="Email" type="email" placeholder="john@example.com" required />
      <Input label="Phone" type="tel" placeholder="+1 (555) 000-0000" />

      <div className="space-y-2">
        <label className="block text-[10px] font-accent font-medium tracking-widest uppercase text-mist">
          Interest
        </label>
        <select
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className={cn(
            "w-full bg-smoke border border-silk/10 px-4 py-3 text-sm font-body transition-all duration-300",
            "focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20",
            interest ? "text-silk" : "text-mist"
          )}
          required
        >
          <option value="" disabled>
            Select your interest
          </option>
          {interestOptions.map((option) => (
            <option key={option} value={option} className="bg-smoke text-silk">
              {option}
            </option>
          ))}
        </select>
      </div>

      <Textarea
        label="Message"
        placeholder="Tell us about your requirements..."
        rows={5}
        required
      />

      <Button type="submit" variant="primary" size="lg" className="w-full">
        Send Message
      </Button>
    </form>
  );
}
