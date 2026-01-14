import {Search, Globe, HelpCircle, User} from "lucide-react";
import Link from "next/link";

export default function Topnavbar() {
    return (
        <nav className="top-navbar flex items-center justify-end w-full min-h-[56px] px-8 bg-gradient-to-r from-[#020617] to-[#0b1220]" aria-label="Utility navigation">
        <div className="logo"></div>
        <ul className="nav-links flex items-center gap-4 sm:gap-6 lg:gap-12 text-white text-sm">
            <li>
            <Link href="/search" aria-label="Search">
            <Search className="w-4 h-4 cursor-pointer hover:scale-110 transition" />
          </Link>
                </li>
            <li className="lang"><a href="#" className="inline-flex items-center gap-1 hover:underline" aria-label="Change language"><Globe className="w-4 h-4" />EN</a></li>
            <li className="contact-support"><a href="#" className="inline-flex items-center gap-1 hover:underline" aria-label="Contact support"><HelpCircle className="w-4 h-4" />Contact Support</a></li>
            <li className="login"><a href="#" className="inline-flex items-center gap-1 hover:underline" aria-label="Login"><User className="w-4 h-4" />Login</a></li>
            
        </ul>
    </nav>
    )
}