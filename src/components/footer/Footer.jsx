import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="flex flex-col">
      <section className="grid grid-cols-1 gap-6 md:grid-cols-4 px-4 py-6 md:place-items-center border-y border-black">
        
        <section>
          <h1 className="font-bold text-xl mb-4 font-signature">Flower World</h1>
          <div className="flex flex-col gap-6">
            <p className="max-w-xl text-neutral-500">
              Your one-stop shop for the types of  <br />
              flowers from indoor to outdoor.
            </p>

            <nav className="flex gap-4">
              <a
                href="#"
                aria-label="Facebook"
                className="text-2xl text-neutral-400 cursor-pointer hover:text-pink-400"
              >
                <FaFacebook />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-2xl text-neutral-400 cursor-pointer hover:text-pink-400"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="text-2xl text-neutral-400 cursor-pointer hover:text-pink-400"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="text-2xl text-neutral-400 cursor-pointer hover:text-pink-400"
              >
                <FaYoutube />
              </a>
            </nav>
          </div>
        </section>

        <nav className="flex flex-col gap-6">
          <h2 className="font-bold text-xl">Shop</h2>
          <ul className="text-neutral-500">
            <li><a href="#" className="hover:text-pink-400">All variety</a></li>
            <li><a href="#" className="hover:text-pink-400">New Arrivals</a></li>
            <li><a href="#" className="hover:text-pink-400">Best Sellers</a></li>
            <li><a href="#" className="hover:text-pink-400">Sale</a></li>
            <li><a href="#" className="hover:text-pink-400">Gift Cards</a></li>
          </ul>
        </nav>

        <nav className="flex flex-col gap-6">
          <h2 className="font-bold text-xl">Support us</h2>
          <ul className="text-neutral-500">
            <li><a href="#" className="hover:text-pink-400">FAQ</a></li>
            <li><a href="#" className="hover:text-pink-400">Contact Us</a></li>
            <li><a href="#" className="hover:text-pink-400">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-pink-400">Size Guide</a></li>
            <li><a href="#" className="hover:text-pink-400">Track Order</a></li>
          </ul>
        </nav>

        <nav className="flex flex-col gap-6">
          <h2 className="font-bold text-xl">Company</h2>
          <ul className="text-neutral-500">
            <li><a href="#" className="hover:text-pink-400">About Us</a></li>
            <li><a href="#" className="hover:text-pink-400">Careers</a></li>
            <li><a href="#" className="hover:text-pink-400">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-pink-400">Terms of Service</a></li>
            <li><a href="#" className="hover:text-pink-400">Blog</a></li>
          </ul>
        </nav>

      </section>


      <section className="grid md:grid-cols-2 place-items-center gap-4 grid-cols-1 py-4">
        <p className="text-neutral-500 text-sm">
          © 2026 flower World. All rights reserved.
        </p>

        <nav className="flex justify-between gap-4 text-neutral-500 text-sm">
          <a href="#" className="hover:text-pink-400">Terms of Service</a>
          <a href="#" className="hover:text-pink-400">Privacy Policy</a>
          <a href="#" className="hover:text-pink-400">Cookie Policy</a>
        </nav>
      </section>
    </footer>
  );
};

export default Footer;
