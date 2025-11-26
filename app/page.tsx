import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div>
      <h1 className="text-bold text-6xl">Hello</h1>
      <Link href="/about">Click me</Link>
    </div>
  );
};

export default page;
