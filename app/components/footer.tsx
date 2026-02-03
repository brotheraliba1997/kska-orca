import React from "react";
import logo from "@/assets/KSKA Logo-02[2].png";
import Image from "next/image";

function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#032246] text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 text-9xl font-bold text-white">
          KSKA
        </div>
        <div className="absolute bottom-0 right-0 text-9xl font-bold text-white">
          KSKA
        </div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className=" relative w-[180px] h-[120px] lg:w-[220px] lg:h-[120px] flex items-center justify-center">
                <Image src={logo} alt="KSKA" className="object-cover" fill />
              </div>
            </div>
         
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#home"
                  className="text-blue-100 hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about-us"
                  className="text-blue-100 hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/indestries"
                  className="text-blue-100 hover:text-white transition-colors"
                >
                  Industries
                </a>
              </li>

              <li>
                <a
                  href="#services"
                  className="text-blue-100 hover:text-white transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/contact-us"
                  className="text-blue-100 hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-blue-100">
              <li>Ranchview Dr. Richardson, California 62639</li>
              <li>+1 234 567 8900</li>
              <li>cyberguard@gmail.com</li>
              <li>(406) 555-0120</li>
            </ul>
           
          </div>
        </div>

        <div className="border-t border-blue-800 pt-8 text-center text-blue-100">
          <p>© 2023 KSKA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;