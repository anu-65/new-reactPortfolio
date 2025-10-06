import React from 'react'
import { FiSun, FiMoon } from 'react-icons/fi'


export default function Navbar(){
return (
<nav className="py-4 px-6 flex justify-between items-center sticky top-0 bg-gradient-to-b from-black/60 to-transparent z-20">
<div className="text-xl font-bold">Anushka Singh</div>
<div className="flex items-center gap-6">
<a href="#projects" className="hover:underline">Projects</a>
<a href="#contact" className="hover:underline">Contact</a>
</div>
</nav>
)
}