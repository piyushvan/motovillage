import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { getTodayDateString, formatDate, validateBookingForm } from "../../utils/validation";
import { logBookingEvent } from "../../utils/logger";

interface BookServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SERVICE_NAMES: Record<string, string> = {
  general: "General Periodic Maintenance",
  tuning: "ECU Calibration & Tuning",
  detail: "PPF & Detailing Showroom",
  diagnostic: "Advanced Computer Diagnostics",
  mechanical: "Mechanical & Engine Repair",
  ceramic: "Ceramic Coating & Paint Correction",
  suspension: "Brake & Suspension Upgrade",
  ac: "AC Service & Gas Recharge",
  custom: "Custom Modification & Wrapping",
};

export const BookServiceModal: React.FC<BookServiceModalProps> = ({ isOpen, onClose }) => {
  const [mounted, setMounted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formValues, setFormValues] = useState({
    name: "", phone: "", car: "", service: "", date: "",
  });

  useEffect(() => {
    requestAnimationFrame(() => {
      setMounted(true);
    });
  }, []);

  // Reset form when opened
  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        setFormValues({ name: "", phone: "", car: "", service: "", date: "" });
        setErrors({});
        setIsSubmitting(false);
      });
    }
  }, [isOpen]);

  if (!isOpen || !mounted || typeof document === "undefined") return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => { const next = { ...prev }; delete next[name]; return next; });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = validateBookingForm(formValues);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    const nameVal = formValues.name.trim();
    const phoneVal = formValues.phone.trim();
    const carVal = formValues.car.trim();
    const serviceLabel = SERVICE_NAMES[formValues.service] || formValues.service;
    const formattedDate = formatDate(formValues.date);

    const message = `🚗 *New Service Booking - Motovillage* 🚗\n\n👤 *Customer Details:*\n• *Name:* ${nameVal}\n• *Phone:* ${phoneVal}\n\n🚘 *Vehicle Details:*\n• *Car:* ${carVal}\n\n🛠️ *Service Details:*\n• *Service Type:* ${serviceLabel}\n• *Preferred Date:* ${formattedDate}`;

    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919904655559";
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`;

    logBookingEvent(formValues.name, formValues.phone, serviceLabel);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
    }, 1000);
  };

  return createPortal(
    <div
      className="book-modal-overlay"
      onClick={onClose}
      data-lenis-prevent
    >
      <div
        className="book-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="book-modal-close"
          onClick={onClose}
          aria-label="Close book modal"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="book-modal-header">
          <span className="dot" />
          <h3 className="book-modal-title">Book A Service</h3>
          <p className="book-modal-subtitle">
            Schedule your premium service at Rajkot&apos;s finest workshop
          </p>
        </div>

        <form
          className="book-modal-form"
          noValidate
          onSubmit={handleSubmit}
        >
          <div className={`form-group ${errors.name ? "has-error" : ""}`}>
            <label htmlFor="book-name">Name</label>
            <input
              type="text"
              id="book-name"
              name="name"
              value={formValues.name}
              onChange={handleInputChange}
              placeholder="Your full name"
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>
          <div className={`form-group ${errors.phone ? "has-error" : ""}`}>
            <label htmlFor="book-phone">Phone Number</label>
            <input
              type="tel"
              id="book-phone"
              name="phone"
              value={formValues.phone}
              onChange={handleInputChange}
              placeholder="Your mobile number"
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>
          <div className={`form-group ${errors.car ? "has-error" : ""}`}>
            <label htmlFor="book-car">Car Make & Model</label>
            <input
              type="text"
              id="book-car"
              name="car"
              value={formValues.car}
              onChange={handleInputChange}
              placeholder="e.g. Audi A4, Fortuner, Creta"
            />
            {errors.car && <span className="error-text">{errors.car}</span>}
          </div>
          <div className={`form-group ${errors.service ? "has-error" : ""}`}>
            <label htmlFor="book-service">Select Service</label>
            <select
              id="book-service"
              name="service"
              value={formValues.service}
              onChange={handleInputChange}
            >
              <option value="">Choose a service...</option>
              <option value="general">General Periodic Maintenance</option>
              <option value="tuning">ECU Calibration & Tuning</option>
              <option value="detail">PPF & Detailing Showroom</option>
              <option value="diagnostic">Advanced Computer Diagnostics</option>
              <option value="mechanical">Mechanical & Engine Repair</option>
              <option value="ceramic">Ceramic Coating & Paint Correction</option>
              <option value="suspension">Brake & Suspension Upgrade</option>
              <option value="ac">AC Service & Gas Recharge</option>
              <option value="custom">Custom Modification & Wrapping</option>
            </select>
            {errors.service && <span className="error-text">{errors.service}</span>}
          </div>
          <div className={`form-group ${errors.date ? "has-error" : ""}`}>
            <label htmlFor="book-date">Preferred Date</label>
            <input
              type="date"
              id="book-date"
              name="date"
              value={formValues.date}
              onChange={handleInputChange}
              min={getTodayDateString()}
              style={{ colorScheme: "dark" }}
            />
            {errors.date && <span className="error-text">{errors.date}</span>}
          </div>
          <button
            type="submit"
            className="btn-primary form-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Redirecting..." : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
};
