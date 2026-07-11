import { Link } from "@tanstack/react-router";
import { Landmark, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary"><Landmark className="h-5 w-5" /></span>
              <span className="font-display text-lg font-bold">Raviteja Associates</span>
            </div>
            <p className="mt-3 text-sm text-white/70">A trusted loan consultancy connecting you with India's top banks and NBFCs. Compare, apply, and get funded — all in one place.</p>
          </div>
          <div>
            <h4 className="font-display font-semibold">Loans</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li><Link to="/loans/$category" params={{ category: "home" }} className="hover:text-white">Home Loan</Link></li>
              <li><Link to="/loans/$category" params={{ category: "car" }} className="hover:text-white">Car Loan</Link></li>
              <li><Link to="/loans/$category" params={{ category: "personal" }} className="hover:text-white">Personal Loan</Link></li>
              <li><Link to="/loans/$category" params={{ category: "education" }} className="hover:text-white">Education Loan</Link></li>
              <li><Link to="/loans/$category" params={{ category: "business" }} className="hover:text-white">Business Loan</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li><Link to="/about" className="hover:text-white">About us</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
              <li><Link to="/auth" className="hover:text-white">Login</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold">Get in touch</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5" /> 4th Floor, Prestige Meridian, MG Road, Bengaluru 560001</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 80 4567 8900</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@ravitejaassociates.in</li>
            </ul>
            <div className="mt-4 flex gap-3 text-white/70">
              <a href="#" aria-label="Facebook"><Facebook className="h-4 w-4 hover:text-white" /></a>
              <a href="#" aria-label="Twitter"><Twitter className="h-4 w-4 hover:text-white" /></a>
              <a href="#" aria-label="LinkedIn"><Linkedin className="h-4 w-4 hover:text-white" /></a>
              <a href="#" aria-label="Instagram"><Instagram className="h-4 w-4 hover:text-white" /></a>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/50 flex flex-col sm:flex-row justify-between gap-2">
          <div>© {new Date().getFullYear()} Raviteja Associates Consultancy. All rights reserved.</div>
          <div>Interest rates shown are indicative. Final rates depend on the lender's assessment.</div>
        </div>
      </div>
    </footer>
  );
}
