"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/navigation";

export default function Navbar(){
    return(
        <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link href="/" className="text-xl font-bold text-gray-900">
                            Destin Bernavil - Portfolio
                        </Link>

                    <div className="flex gap-8">
                         {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="
                                    text-gray-600 
                                    hover:text-gray-900
                                    transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    </div>
                </div>
        </nav> 
    )
}