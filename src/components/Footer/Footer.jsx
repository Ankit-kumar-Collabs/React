import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">

        {/* Company Info */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">
            SoftCrayons
          </h2>
          <p className="text-sm">
            We provide industry-level IT training and help students build strong careers
            in development, data science, and cloud technologies.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Service</li>
            <li className="hover:text-white cursor-pointer">Blogs</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Popular Courses
          </h3>
          <ul className="space-y-2">
            <li>React JS</li>
            <li>Python</li>
            <li>Data Science</li>
            <li>Digital Marketing</li>
            <li>Java Full Stack</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Contact Us
          </h3>
          <p className="text-sm">Noida, India</p>
          <p className="text-sm">info@softcrayons.com</p>
          <p className="text-sm">+91 8545012345</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;