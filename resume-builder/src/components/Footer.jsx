import React from "react";
import { Facebook, Twitter, Linkedin, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white/10 border-t border-white/20 backdrop-blur-md py-8 px-8 text-center mt-auto">
      <div className="flex justify-center gap-6 mb-4">
        <a href="#" className="text-black hover:text-purple-700">
          <Facebook className="w-5 h-5" />
        </a>
        <a href="#" className="text-black hover:text-purple-700">
          <Twitter className="w-5 h-5" />
        </a>
        <a href="#" className="text-black hover:text-purple-700">
          <Linkedin className="w-5 h-5" />
        </a>
        <a href="#" className="text-black hover:text-purple-700">
          <Github className="w-5 h-5" />
        </a>
      </div>

      <div className="text-black text-sm">
        <p>© {new Date().getFullYear()} ResumeBuilder. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-2">
          <a href="/privacy" className="hover:text-purple-700">Privacy Policy</a>
          <a href="/terms" className="hover:text-purple-700">Terms of Service</a>
          <a href="/contact" className="hover:text-purple-700">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
