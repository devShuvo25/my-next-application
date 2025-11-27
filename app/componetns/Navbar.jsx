"use client";
import React, { useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import { IoCartOutline } from "react-icons/io5";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { data } = useSession();

  const toggleDrawer = () => setDrawerOpen(!drawerOpen);
  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50 px-5 py-3 flex items-center justify-between">
        {/* Hamburger + Logo */}
        <div className="flex items-center gap-3">
          <button className="lg:hidden text-2xl" onClick={toggleDrawer}>
            {drawerOpen ? <HiX /> : <HiMenu />}
          </button>
          <span className="text-2xl font-bold">Shoppora</span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden lg:flex gap-6">
          <li><Link href="/" className="hover:text-primary">Home</Link></li>
          <li><Link href="/products" className="hover:text-primary">Products</Link></li>
          <li><Link href="/services" className="hover:text-primary">Services</Link></li>
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative">
            <IoCartOutline size={25} />
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </Link>

          {data?.user ? (
            <div className="flex items-center gap-2">
              <button onClick={() => signOut()} className="btn btn-sm">Logout</button>
              <Image
                src={data.user.image}
                width={40}
                height={40}
                alt={data.user.name}
                className="rounded-full border-2 border-orange-500"
              />
            </div>
          ) : (
            <Link href="/login" className="btn btn-sm">Login</Link>
          )}
        </div>
      </nav>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed top-[64px] left-0 w-full bg-white shadow-md z-40">
          <ul className="flex flex-col p-4 gap-4">
            <li><Link href="/" onClick={closeDrawer}>Home</Link></li>
            <li><Link href="/products" onClick={closeDrawer}>Products</Link></li>
            <li><Link href="/services" onClick={closeDrawer}>Services</Link></li>
            {data?.user ? (
              <li><button onClick={() => { signOut(); closeDrawer(); }}>Logout</button></li>
            ) : (
              <li><Link href="/login" onClick={closeDrawer}>Login</Link></li>
            )}
          </ul>
        </div>
      )}

      {/* Page padding so content is not hidden behind fixed navbar */}
      <div className="pt-20"></div>
    </>
  );
};

export default Navbar;
