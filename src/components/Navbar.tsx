"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navlinks = [
    { name: "Home", href: "/"},
    { name: "About Me (Skills)", href: "/about"},
    { name: "My Projects", href: "/projects"},
    { name: "Photography Portfolio", href: "/photography"},
    { name: "Contact", href: "/contact"}
];

return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
        <div className="max-w-7x1 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
                <Link href="/" className="text-x1 font-bold text-gray-900">
                </Link>
            </div>

        </div>
    </nav> 
)