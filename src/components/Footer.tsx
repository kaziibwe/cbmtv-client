"use client";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaTiktok,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiThreads } from "react-icons/si"; // Thread icon
import Image from "next/image";

export const Footer = () => {
  return (
    <footer
      className="footer bg-white/5 text-[#fff] text-center py-24 space-y-14 px-10"
    >
      {/* Privacy Section */}
      <div className="mx-auto text-left max-md:grid grid-cols-2 sm:text-center space-x-5 leading-loose font-light text-white/50">
        <a className="hover:text-white whitespace-nowrap text-right" href="#">Privacy Policy</a>
        <a className="hover:text-white whitespace-nowrap" href="#">Terms of Use</a>
        <a className="hover:text-white text-right" href="https://cbmbrothers.org/" target="_blank" rel="noopener noreferrer">Advertise</a>
        <a className="hover:text-white" href="#" >Contact Us</a>
      </div>

      {/* Social Media */}
      <div className="mx-auto flex items-center space-x-5 justify-center">
        <a href="https://www.facebook.com/cbmbrotherscbm" target="_blank" rel="noopener noreferrer" aria-label="Facebook" ><FaFacebookF size={24} /></a>
        <a href="https://x.com/CBMBrothers" target="_blank" rel="noopener noreferrer" aria-label="Twitter" ><FaXTwitter size={24} /></a>
        <a href="https://www.instagram.com/cbmbrothers/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" ><FaInstagram size={24} /></a>
        <a href="https://www.youtube.com/@CBMTVUG" target="_blank" rel="noopener noreferrer" aria-label="YouTube" ><FaYoutube size={24} /></a>
        <a href="#" aria-label="WhatsApp" ><FaWhatsapp size={24} /></a>
        <a href="#" aria-label="TikTok" ><FaTiktok size={24} /></a>
        <a href="#" aria-label="Threads" ><SiThreads size={24} /></a>
      </div>

      {/* Logo */}
      <div className="mx-auto flex items-center space-x-5 justify-center">
        <Image
          src="/images/CBM TV Yellow Logo.png" // make sure this path is correct
          alt="CBM TV Logo"
          width={100}
          height={40}
        />
      </div>

      {/* CBM Brothers Product Text */}
      <p className="text-[#ccc]/50">
        Copyright &copy; {new Date().getFullYear()} CBM TV – A product of CBM Brothers. All rights reserved.
      </p>
    </footer>
  );
}
