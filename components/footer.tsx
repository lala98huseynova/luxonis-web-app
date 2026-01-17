"use client";
import { useState } from "react";
import Link from "next/link";

const Footer = () => {
  const [email, setEmail] = useState("");
  const isValidEmail = (email: string) => /\S+@\S+\.\S+/.test(email);
  const footerLinks = [
    {
      links: [
        "Luxonis Homepage",
        "Hardware Documentation",
        "DepthAI’s Documentation",
        "GitHub Repository",
      ],
    },
    {
      links: [
        "FAQ",
        "Shipping Info",
        "Warranty & Refund Policy",
        "Terms and Conditions",
        "Privacy Policy",
      ],
    },
    {
      links: [
        "Product Pricing Change",
        "Certificates",
        "Other Devices",
        "Distributors",
      ],
    },
    {
      title: "Newsletter signup",
      newsletter: true,
    },
    {
      title: "Contact Luxonis",
      contact: true,
    },
  ];
  return (
    <footer className="border-t bg-white">
      <div className="wrapper py-14 w-full">
        <div className="grid grid-cols-1 gap-14 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {footerLinks.map((col, idx) => {
            return (
              <div key={idx}>
                {col.title && (
                  <h4 className="mb-4 text-lg font-semibold tracking-wide text-gray-900">
                    {col.title}
                  </h4>
                )}
                {col.links && (
                  <ul className="space-y-3">
                    {col.links.map((link) => (
                      <li key={link}>
                        <Link
                          href="/"
                          className="text-sm text-[#667085] tracking-wide hover:text-black transition"
                        >
                          {link}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

                {col.newsletter && (
                  <div>
                    <p className="mb-4 text-sm text-[#667085]">
                      Be the first to learn about our new products and updates
                    </p>
                    <form className="flex ">
                      <input
                        type="email"
                        placeholder="Your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1 border px-1 py-2 text-sm focus:outline-none "
                      />
                      <button
                        type="submit"
                        disabled={!isValidEmail(email)} // disable if email is invalid
                        className={`
                            px-1 py-2  text-sm font-medium text-white transition
                            ${
                              isValidEmail(email)
                                ? "bg-[#5724e8] hover:bg-[#461acb] opacity-100"
                                : "bg-gray-300 cursor-not-allowed opacity-60"
                            }
                            `}
                      >
                        Subscribe
                      </button>
                    </form>
                  </div>
                )}

                {col.contact && (
                  <div>
                    <p className="mb-2 text-sm text-[#667085]">
                      <a
                        href="mailto:support@luxonis.com"
                        className="hover:text-black transition"
                      >
                        support@luxonis.com
                      </a>
                    </p>
                    <Link
                      href="/"
                      className="text-sm font-medium tracking-wide text-black hover:underline"
                    >
                      Talk to Sales
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
