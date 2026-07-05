import React from "react";
import { MailOpen, PhoneCall } from "lucide-react";
import contactInfoImg from "../assets/images/contact-info-img.png";

/**
 * Left-side contact info card
 */
const ContactInfo = () => (
  <div className="w-full lg:w-[37%] rounded-2xl bg-[#303030] flex flex-col justify-between items-center py-12 sm:py-16 lg:py-22 gap-12 overflow-hidden">
    {/* Phone */}
    <div className="flex flex-col justify-center items-center gap-4 px-4 text-center">
      <PhoneCall color="#2282c6" size={36} />

      <p className="text-[#FFFFFFBD] text-[15px] sm:text-[17px] font-onest">
        Call Support Center 24/7
      </p>

      <p className="font-onest text-white text-[18px] sm:text-[20px]">
        07367674000
      </p>
    </div>

    {/* Email */}
    <div className="flex flex-col justify-center items-center gap-3 px-4 text-center">
      <MailOpen color="#2282c6" size={36} />

      <p className="text-[#FFFFFFBD] text-[15px] sm:text-[17px] font-onest">
        Write To Us
      </p>

      <p className="font-onest text-white text-[16px] sm:text-[20px] break-all">
        info@vanlocksecurity.co.uk
      </p>
    </div>

    {/* Image */}
    <img
      src={contactInfoImg}
      className="w-[55%] sm:w-[45%] object-cover"
      alt="Support Agent Illustration"
    />
  </div>
);

/**
 * Contact form section
 */
const ContactForm = () => (
  <div className="w-full lg:w-[57%] rounded-2xl bg-background flex flex-col gap-10 px-5 sm:px-8 lg:px-15 py-8 sm:py-10 overflow-hidden">
    {/* Heading */}
    <header className="flex flex-col gap-3">
      <p className="text-[14px] sm:text-[16px] text-primary font-onest uppercase font-semibold tracking-widest">
        Contact us
      </p>

      <p className="text-[30px] sm:text-[40px] font-onest font-semibold capitalize leading-tight">
        Get in touch with us
      </p>
    </header>

    {/* Form */}
    <form
      className="flex flex-col sm:flex-row flex-wrap gap-5 sm:gap-7 w-full"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        className="p-4 rounded-md w-full sm:w-[47%] bg-white font-onest font-extralight text-[#303030] outline-none"
        placeholder="First Name"
        type="text"
      />

      <input
        className="p-4 rounded-md w-full sm:w-[47%] bg-white font-onest font-extralight text-[#303030] outline-none"
        placeholder="Last Name"
        type="text"
      />

      <input
        className="p-4 rounded-md w-full sm:w-[47%] bg-white font-onest font-extralight text-[#303030] outline-none"
        placeholder="Email"
        type="text"
      />

      <input
        className="p-4 rounded-md w-full sm:w-[47%] bg-white font-onest font-extralight text-[#303030] outline-none"
        placeholder="Phone No"
        type="text"
      />

      <textarea
        className="h-40 p-4 rounded-md w-full bg-white font-onest font-extralight text-[#303030] outline-none resize-none"
        placeholder="Message"
        name="message"
        id="contact-message"
      ></textarea>
    </form>

    {/* Button */}
    <button className="p-4 bg-primary text-white font-onest w-full sm:w-52 rounded-md cursor-pointer hover:bg-blue-600 transition-colors">
      Submit Form
    </button>
  </div>
);

/**
 * Main Contact Section
 */
const ContactUs = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row items-stretch gap-8 lg:gap-10 py-20 overflow-hidden">
      <ContactInfo />
      <ContactForm />
    </section>
  );
};

export default ContactUs;
