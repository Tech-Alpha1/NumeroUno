"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ContactForm({
 compact = false,
 actionUrl = "https://formspree.io/f/xlgpjjdl",
 source = "",
}) {
 const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    
    const data = {
      name: formData.get("name"),
      business: formData.get("business"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      goal: formData.get("goal"),
      budget: formData.get("budget"),
      source: source || formData.get("source") || "Contact Form"
    };

    if (!data.business || !data.phone) return;

    if (!supabase) {
      console.warn('Supabase not connected. Skipping database insert.');
      return;
    }

    try {
      const { error } = await supabase
        .from('contacts')
        .insert([data]);

      if (!error) {
        setSubmitted(true);
      } else {
        console.error('Supabase error:', error);
      }
    } catch (error) {
      console.error('Submission error:', error);
    }
  };

 if (submitted) {
 return (
 <div className="text-center py-10">
 <div className="text-5xl mb-3">✅</div>
 <h3 className=" text-xl card-h3 text-blue mb-2">
 Request Received!
 </h3>
 <p className="text-sm text-muted">
 Our team will reach out within 24 hours via WhatsApp.
 </p>
 </div>
 );
 }

 return (
 <form action={actionUrl} method="POST" onSubmit={handleSubmit} className="flex flex-col gap-4">
 <input type="text" name="_gotcha" style={{ display: "none" }} />
 {source && <input type="hidden" name="source" value={source} />}
 <div className={`grid ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"} gap-3`}>
 <div>
 <label htmlFor="cf-name">Your Name</label>
 <input type="text" id="cf-name" name="name" placeholder="Your name" />
 </div>
 <div>
 <label htmlFor="cf-business">Business Name *</label>
 <input
 type="text"
 id="cf-business"
 name="business"
 placeholder="Your business"
 required
 />
 </div>
 </div>
 <div className={`grid ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"} gap-3`}>
 <div>
 <label htmlFor="cf-phone">Phone / WhatsApp *</label>
 <input
 type="tel"
 id="cf-phone"
 name="phone"
 placeholder="+91 XXXXX XXXXX"
 required
 />
 </div>
 <div>
 <label htmlFor="cf-email">Email *</label>
 <input
 type="email"
 id="cf-email"
 name="email"
 placeholder="you@business.com"
 required
 />
 </div>
 </div>
  <div>
    <label htmlFor="cf-goal">Which service are you interested in?</label>
    <select id="cf-goal" name="goal">
      <option value="">Select a package</option>
      <option>Website Development (one-time)</option>
      <option>Website + Social Media (monthly)</option>
      <option>Digital Business Launch (3 months)</option>
      <option>Not sure — need your guidance</option>
      <option>General Enquiry</option>
    </select>
  </div>
 <div>
 <label htmlFor="cf-budget">Monthly Marketing Budget</label>
 <select id="cf-budget" name="budget">
 <option value="">Select range</option>
 <option>Under ₹10,000</option>
 <option>₹10,000 – ₹30,000</option>
 <option>₹30,000 – ₹1,00,000</option>
 <option>₹1,00,000+</option>
 <option>Just exploring options</option>
 </select>
 </div>
 <button
 type="submit"
 className="w-full bg-blue text-navy text-[15px] cta-btn py-4 rounded-xl hover:bg-blue-dark transition-colors cursor-pointer"
 >
 Send Details →
 </button>
 <p className="text-xs text-muted text-center">
 Takes 60 seconds · Response within 24 hours
 </p>
 </form>
 );
}
