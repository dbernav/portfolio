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
]

