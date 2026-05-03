import React, { useState,useEffect } from 'react'
import {Menu, X} from 'lucide-react'

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
//   { href: "#experience", label: "Experience" },
//   { href: "#testimonials", label: "Testimonials" },
];

function Navbar() {
    const [isMenuOpen,setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
        setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  return (
    <header className={`fixed top-0 left-0 right-0  z-100 ${isScrolled ? "bg-gray-700" :"bg-gray-900"}`}>

        <nav className='mx-auto px-6 py-2 flex justify-between items-center'>
            <a href="#" className='bg-black text-white rounded-full p-1'>DS</a>

            {/* Desktop Nav */}
            <div className='hidden sm:flex gap-2 '>
                {
                    navLinks.map((link,index)=>(
                        <a href={link.href}>{link.label}</a>
                    ))
                }
            </div>

            <a href="#contact"><button className='hidden sm:block p-2 text-white bg-[#20b2a6] p-2 rounded-2xl'>Contact Me</button></a>

            <button className='sm:hidden' onClick={()=>setIsMenuOpen(prev=>!prev)}>
                { isMenuOpen ? <X/> : <Menu /> }
            </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && <div className='sm:hidden bg-gray-800 animate-fade-in'>
            <div className=' flex flex-col p-6 text-neutral-300 gap-2'> 
                {navLinks.map((link,index)=>(
                    <a href={link.href} onClick={()=>setIsMenuOpen(false)}>{link.label}</a>
                ))}
                <a href="#contact"><button className='p-2 text-white bg-[#20b2a6] p-2 rounded-2xl w-full' onClick={()=>setIsMenuOpen(false)}>Contact Me</button></a>
            </div>
        </div>}
    </header>
  )
}

export default Navbar
