"use client"

import { ArrowUpRight, CheckCircle2, MailIcon, PhoneCall, XCircle } from "lucide-react";
import Link from "next/link";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setIsSending(true);
    setStatus("idle");

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form.current,
        {
          publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
        }
      );
      setStatus("success");
      setMessage("Message sent successfully! I'll get back to you soon.");
      form.current.reset();
    } catch (error: any) {
      console.error("EmailJS Error:", error);
      setStatus("error");
      setMessage("Failed to send message. Please try again or email me directly.");
    } finally {
      setIsSending(false);
      setTimeout(() => {
        setStatus("idle");
        setMessage("");
      }, 5000);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-50 px-4 md:px-0 overflow-hidden">
      <div>
        <div className="flex flex-col space-y-2">
          <h2 className="text-6xl sm:text-8xl md:text-[10rem] changa uppercase text-start dark:text-white text-black leading-none">
            have a project?
          </h2>
          
          <div className="flex flex-col lg:flex-row items-start justify-between gap-16 lg:gap-12">
            <form ref={form} onSubmit={handleSendEmail} className="w-full lg:w-1/2 space-y-4 md:space-y-6">
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-lg font-medium">
                  Name
                </label>
                <input
                  id="name"
                  name="user_name"
                  required
                  type="text"
                  placeholder="John Doe"
                  className="px-4 py-3 rounded-xl outline-none border-black/20 border-2 dark:border-white/30 bg-transparent focus:border-black dark:focus:border-white transition-colors"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-lg font-medium">
                  Email
                </label>
                <input
                  id="email"
                  name="user_email"
                  required
                  type="email"
                  placeholder="johndoe@gmail.com"
                  className="px-4 py-3 rounded-xl outline-none border-black/20 border-2 dark:border-white/30 bg-transparent focus:border-black dark:focus:border-white transition-colors"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label htmlFor="message" className="text-lg font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  name="message"
                  placeholder="Your message here..."
                  rows={6}
                  className="px-4 py-3 rounded-xl outline-none border-black/20 border-2 dark:border-white/30 bg-transparent focus:border-black dark:focus:border-white transition-colors"
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={isSending}
                className="w-full mt-4 py-4 group rounded-xl cursor-pointer flex items-center bg-black text-white dark:bg-white dark:text-black text-center justify-center uppercase font-semibold text-lg transition-all hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <p className="">{isSending ? "Sending..." : "Send Message"}</p>
                {!isSending && <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </button>

              {status !== "idle" && (
                <div className={`mt-4 p-4 rounded-xl flex items-center gap-3 ${
                  status === "success" 
                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" 
                    : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                }`}>
                  {status === "success" ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
                  <p className="font-medium">{message}</p>
                </div>
              )}
            </form>

            <div className="w-full lg:w-auto flex flex-col items-center lg:items-end text-center lg:text-right">
              <h2 className="text-7xl sm:text-8xl md:text-[10rem] changa uppercase leading-none mb-8 text-nowrap">
                let's talk
              </h2>
              <div className="flex flex-wrap justify-center lg:justify-end gap-4 font-medium">
                <Link
                  href={"mailto:obhahiepraise@gmail.com"}
                  className="flex items-center gap-3 py-3 px-6 bg-black text-white hover:bg-zinc-800 transition-all dark:bg-white dark:text-black dark:hover:bg-zinc-200 border border-black dark:border-white rounded-full text-lg"
                >
                  <MailIcon width={20} />
                  <span>Email me</span>
                </Link>
                <Link
                  href={"tel:+2349153312182"}
                  className="flex items-center gap-3 py-3 px-6 text-black dark:text-white border border-black/20 dark:border-white/20 hover:border-black dark:hover:border-white transition-all rounded-full text-lg"
                >
                  <PhoneCall width={20} />
                  <span>Call me</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
