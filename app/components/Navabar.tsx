import Link from "next/link";
import React from "react";

const Navabar = () => {
  return (
    <div className="max-w-3xl mx-auto py-4 flex gap-x-4 border-b-2">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/tours">Tours</Link>
      <Link href="/info/contact">Contact</Link>
      <Link href="/actions">Actions</Link>
    </div>
  );
};

export default Navabar;
