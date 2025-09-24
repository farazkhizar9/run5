import React from "react";
import Image from "next/image";

const BatPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">Cricket Bat</h1>
      <Image src="/q.jpeg" alt="Bat" width={400} height={300} className="mx-auto rounded shadow" />
      <p className="mt-4">Our premium bat is made with the finest willow, perfect for power shots.</p>
      <p className="text-green-600 font-bold mt-3 text-xl">$50</p>
    </div>
  );
};

export default BatPage;
