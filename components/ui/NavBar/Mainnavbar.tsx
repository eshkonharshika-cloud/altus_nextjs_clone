import { Menu } from "lucide-react";
import Link from "next/link";

export default function MainNav() {
    return (
    <nav className="down-navbar bg-gradient-to-r from-[#020617] to-[#001a70]" aria-label="Primary navigation">
        <div className="container max-w-7xl mx-auto px-4  sm:px-6 lg:px-16 flex items-center justify-between min-h-[72px]">
            <div className="nav-brand text-white text-xl sm:text-2xl font-bold">Altus Group</div>

            <button className="lg:hidden flex flex-col gap-1" aria-label="Open menu" aria-expanded="false">
        
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
            </button>
        <ul className="hidden lg:flex items-center gap-8 text-white font-medium" id="primary-menu">
            <li><a href="#" className="hover:text-blue-400">altus group</a></li>
            <li><a href="#" className="hover:text-blue-400">argus intelligence</a></li>
            <li><a href="#" className="hover:text-blue-400">software services</a></li>
            <li><a href="#" className="hover:text-blue-400">expertise</a></li>
            <li><a href="#" className="hover:text-blue-400">resources</a></li>
            <li><a href="#" className="hover:text-blue-400">company</a></li>
            <li>
            <a href="#" className="contact-us inline-flex items-center gap-2 bg-lime-400 text-black px-5 py-2 rounded-full font-semibold hover:bg-blue-500 hover:text-white transition" >Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
            </li>
        </ul>
        </div>
    </nav>
    );
}