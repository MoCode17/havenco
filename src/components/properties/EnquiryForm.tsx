"use client";

import { useState } from "react";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <p className="font-heading text-2xl text-silk mb-2">Thank You</p>
        <p className="text-mist text-sm">
          We&apos;ll be in touch within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Full Name" placeholder="Your full name" required />
      <Input
        label="Email"
        type="email"
        placeholder="your@email.com"
        required
      />
      <Input label="Phone" type="tel" placeholder="+1 (555) 000-0000" />
      <Textarea label="Message" placeholder="I'm interested in this property..." rows={4} />
      <Button type="submit" variant="primary" className="w-full">
        Send Enquiry
      </Button>
    </form>
  );
}
