import React from "react";
import Link from "next/link";

export default function Footer() {
  const departments = ["Spices", "Nuts & Seeds", "Cold-Pressed Oils", "Homemade Pickles", "Natural Fragrances"];
  const aboutUs = ["Our Sourcing", "Sustainability", "Heritage Stories", "Careers", "Press & News"];
  const services = ["Gift Vouchers", "E-Gift Cards", "Tabby Split Payment", "Store Pickup", "Express Delivery"];
  const help = ["Track Delivery", "Shipping Policy", "Refunds & Returns", "Customer Support", "FAQ"];

  const linkStyle = "text-sm text-gray-600 hover:text-[#7A3E1D] transition-colors relative block w-fit after:content-[''] after:w-0 after:h-[1.5px] after:bg-[#7A3E1D] after:block after:transition-all after:duration-300 hover:after:w-full";

  return (
    <footer className="mt-24 border-t border-gray-300/60 pt-16 pb-8 bg-transparent text-gray-800 space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Brand Info Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="font-outfit text-gray-800 font-extrabold text-2xl tracking-tight">
              Pack Box
            </span>
          </div>
          <p className="text-gray-500 text-xs leading-relaxed font-semibold">
            Delivering the finest authentic spices, rich cold-pressed oils, premium seeds, and artisanal pickles directly from nature's pantry.
          </p>
          {/* Payment Methods */}
          <div className="pt-2">
            <div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-2">Accepted Payments</div>
            <div className="flex gap-2 text-gray-400 font-extrabold text-xs">
              <span className="bg-white/60 px-2 py-1 rounded border border-gray-200">Visa</span>
              <span className="bg-white/60 px-2 py-1 rounded border border-gray-200">MC</span>
              <span className="bg-white/60 px-2 py-1 rounded border border-gray-200">Klarna</span>
              <span className="bg-white/60 px-2 py-1 rounded border border-gray-200">ApplePay</span>
            </div>
          </div>
        </div>

        {/* Departments Column */}
        <div className="space-y-4">
          <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Department</h4>
          <ul className="space-y-2">
            {departments.map((link) => (
              <li key={link}>
                <Link href="/categories" className={linkStyle}>
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* About Us Column */}
        <div className="space-y-4">
          <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">About Us</h4>
          <ul className="space-y-2">
            {aboutUs.map((link) => (
              <li key={link}>
                <Link href="#" className={linkStyle}>
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Column */}
        <div className="space-y-4">
          <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Services</h4>
          <ul className="space-y-2">
            {services.map((link) => (
              <li key={link}>
                <Link href="#" className={linkStyle}>
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Help Column */}
        <div className="space-y-4">
          <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Help & Support</h4>
          <ul className="space-y-2">
            {help.map((link) => (
              <li key={link}>
                <Link href="#" className={linkStyle}>
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Copyright bar */}
      <div className="border-t border-gray-300/40 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-semibold text-gray-500">
        <div>
          © {new Date().getFullYear()} Pack Box / Gromuse. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-[#7A3E1D] transition-colors">Terms of Use</a>
          <a href="#" className="hover:text-[#7A3E1D] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#7A3E1D] transition-colors">Cookie Preferences</a>
        </div>
      </div>
    </footer>
  );
}
