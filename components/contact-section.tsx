"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Map } from "lucide-react";
import { sanityClient } from "@/lib/sanity.client";
import { contactInformationQuery, type ContactInformation } from "@/lib/queries";

export default function ContactSection() {
  const [data, setData] = useState<ContactInformation | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    class: "",
    message: "",
  });

  useEffect(() => {
    sanityClient
      .fetch<ContactInformation>(contactInformationQuery)
      .then(setData)
      .catch(() => setData(null));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappNumber = data?.whatsappNumber ?? "919594739801";
    const programName = formData.class;

    const messageText = `Hello! I would like to inquire about admissions. Here are my details:\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Program/Class:* ${programName}\n*Message:* ${formData.message}`;

    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
    setFormData({ name: "", phone: "", class: "", message: "" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const mapAddress =
    data?.address ?? "C-3, Sahakar Housing Society, Shivaji Nagar, Asalpha Link Road, Ghatkopar West, Mumbai - 400084";
  
  const googleMapsUrl =
    data?.googleMapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddress)}`;

  const phoneNumber = data?.phoneNumber ?? "95947 39801";
  const phoneLink = data?.phoneLink ?? "9594739801";
  const email = data?.email ?? "vishwanathclasses1992@gmail.com";
  const officeHoursWeekdays = data?.officeHoursWeekdays ?? "Mon – Sat: 8:00 AM – 8:00 PM";
  const officeHoursSunday = data?.officeHoursSunday ?? "Sun: 10:00 AM – 6:00 PM";
  
  const programs = data?.programs ?? [
    "Class 9 (Foundation)",
    "Class 10 (Boards)",
    "Class 11 (Science)",
    "Class 12 (Boards)",
    "JEE Prep",
    "NEET Prep",
    "MHT-CET Prep",
  ];

  return (
    <section
      id="contact"
      style={{
        position: "relative",
        padding: "5rem 0 4rem",
        background: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 1rem", position: "relative" }}>

        {/* Section Header */}
        <motion.div
          style={{ textAlign: "center", marginBottom: "3rem" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.25rem" }}>
            <span className="gold-badge">
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#C9A227",
                  display: "inline-block",
                  marginRight: "8px",
                  animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                }}
              />
              Admissions Desk Active
            </span>
          </div>
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
              fontSize: "clamp(1.75rem, 5vw, 2.75rem)",
              fontWeight: 800,
              color: "#0F172A",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              margin: "0 0 1rem",
            }}
          >
            Get in Touch
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "clamp(0.9rem, 2.5vw, 1.0625rem)",
              lineHeight: 1.65,
              color: "#64748B",
              maxWidth: "480px",
              margin: "0 auto",
              padding: "0 0.5rem",
            }}
          >
            Fill out the form below or locate our classes directly. Our advisors
            are ready to help.
          </p>
        </motion.div>

        {/* Contact Grid */}
        <motion.div
          className="contact-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Contact Form Card */}
          <motion.div variants={itemVariants} className="contact-form-card">
            <h3
              style={{
                fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
                fontSize: "clamp(1.1rem, 3vw, 1.375rem)",
                fontWeight: 700,
                color: "#0F172A",
                margin: "0 0 1.75rem",
                letterSpacing: "-0.02em",
              }}
            >
              Send us a Message
            </h3>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div>
                <label className="label-premium" htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="input-premium"
                  required
                />
              </div>

              <div>
                <label className="label-premium" htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your mobile number"
                  className="input-premium"
                  required
                />
              </div>

              <div>
                <label className="label-premium" htmlFor="contact-class">Class / Program</label>
                <select
                  id="contact-class"
                  name="class"
                  value={formData.class}
                  onChange={handleChange}
                  className="select-premium"
                  required
                >
                  <option value="">Select a program</option>
                  {programs.map((prog) => (
                    <option key={prog} value={prog}>
                      {prog}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label-premium" htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your query or goals..."
                  className="textarea-premium"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ justifyContent: "center", width: "100%", display: "flex", alignItems: "center", gap: "0.5rem", boxSizing: "border-box" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 448 512"
                  fill="currentColor"
                  style={{ width: "18px", height: "18px", flexShrink: 0 }}
                >
                  <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                </svg>
                Send via WhatsApp
              </button>
            </form>
          </motion.div>

          {/* Right: Map + Contact Details */}
          <motion.div variants={itemVariants} style={{ display: "flex", flexDirection: "column", gap: "1.25rem", minWidth: 0 }}>
            {/* Map */}
            <div
              style={{
                background: "#F8F7F4",
                border: "1px solid #E5E7EB",
                borderRadius: "16px",
                overflow: "hidden",
                height: "260px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
                flexShrink: 0,
              }}
            >
              <iframe
                title="Google Maps"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(mapAddress)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                style={{ width: "100%", height: "100%", border: "none", display: "block" }}
                allowFullScreen
                loading="lazy"
              />
            </div>

            {/* Open in Maps */}
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
              style={{ justifyContent: "center", textAlign: "center", boxSizing: "border-box" }}
            >
              <Map style={{ width: "18px", height: "18px", flexShrink: 0 }} />
              Open in Google Maps
            </a>

            {/* Contact Details Card */}
            <div
              style={{
                background: "#FFFFFF",
                border: "1px solid #E5E7EB",
                borderRadius: "16px",
                padding: "1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
                minWidth: 0,
              }}
            >
              {/* Address */}
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", gap: "0.875rem", alignItems: "flex-start", textDecoration: "none", borderRadius: "10px", padding: "0.5rem", margin: "-0.5rem", transition: "background 0.2s ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#F8F7F4" }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent" }}
              >
                <div style={{ flexShrink: 0, width: "38px", height: "38px", borderRadius: "10px", background: "rgba(201,162,39,0.1)", border: "1px solid rgba(201,162,39,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MapPin style={{ width: "16px", height: "16px", color: "#C9A227", strokeWidth: 1.75 }} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.6875rem", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 0.2rem" }}>Address</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.85rem", fontWeight: 500, color: "#1E293B", margin: 0, lineHeight: 1.5, wordBreak: "break-word" }}>{mapAddress}</p>
                </div>
              </a>

              <div style={{ height: "1px", background: "#F3F4F6" }} />

              {/* Phone */}
              <a
                href={`tel:${phoneLink}`}
                style={{ display: "flex", gap: "0.875rem", alignItems: "center", textDecoration: "none", borderRadius: "10px", padding: "0.5rem", margin: "-0.5rem", transition: "background 0.2s ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#F8F7F4" }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent" }}
              >
                <div style={{ flexShrink: 0, width: "38px", height: "38px", borderRadius: "10px", background: "rgba(201,162,39,0.1)", border: "1px solid rgba(201,162,39,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Phone style={{ width: "16px", height: "16px", color: "#C9A227", strokeWidth: 1.75 }} />
                </div>
                <div>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.6875rem", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 0.2rem" }}>Direct Hotline</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.9375rem", fontWeight: 600, color: "#0F172A", margin: 0 }}>{phoneNumber}</p>
                </div>
              </a>

              <div style={{ height: "1px", background: "#F3F4F6" }} />

              {/* Email */}
              <a
                href={`mailto:${email}`}
                style={{ display: "flex", gap: "0.875rem", alignItems: "center", textDecoration: "none", borderRadius: "10px", padding: "0.5rem", margin: "-0.5rem", transition: "background 0.2s ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#F8F7F4" }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent" }}
              >
                <div style={{ flexShrink: 0, width: "38px", height: "38px", borderRadius: "10px", background: "rgba(201,162,39,0.1)", border: "1px solid rgba(201,162,39,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Mail style={{ width: "16px", height: "16px", color: "#C9A227", strokeWidth: 1.75 }} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.6875rem", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 0.2rem" }}>E-Mail</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.875rem", fontWeight: 600, color: "#0F172A", margin: 0, wordBreak: "break-all" }}>{email}</p>
                </div>
              </a>

              <div style={{ height: "1px", background: "#F3F4F6" }} />

              {/* Office Hours */}
              <div style={{ display: "flex", gap: "0.875rem", alignItems: "flex-start" }}>
                <div style={{ flexShrink: 0, width: "38px", height: "38px", borderRadius: "10px", background: "rgba(201,162,39,0.1)", border: "1px solid rgba(201,162,39,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Clock style={{ width: "16px", height: "16px", color: "#C9A227", strokeWidth: 1.75 }} />
                </div>
                <div>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.6875rem", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 0.2rem" }}>Office Hours</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.875rem", fontWeight: 500, color: "#1E293B", margin: 0, lineHeight: 1.6 }}>
                    {officeHoursWeekdays}<br />
                    {officeHoursSunday}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          align-items: start;
        }
        .contact-form-card {
          background: #FFFFFF;
          border: 1px solid #E5E7EB;
          border-radius: 16px;
          padding: 1.5rem;
          box-shadow: 0 4px 24px rgba(0,0,0,0.05);
          min-width: 0;
          box-sizing: border-box;
        }
        @media (min-width: 480px) {
          .contact-form-card {
            padding: 2rem;
          }
        }
        @media (min-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
          .contact-form-card {
            padding: 2.5rem;
          }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        /* Ensure inputs never overflow on mobile */
        .input-premium,
        .select-premium,
        .textarea-premium {
          width: 100% !important;
          max-width: 100% !important;
          box-sizing: border-box !important;
          background-color: #FFFFFF !important;
        }
      `}</style>
    </section>
  );
}
