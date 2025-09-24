import React from "react";
import Image from "next/image";

const BallPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">Cricket Ball</h1>
      <Image src="/ff.jpeg" alt="Ball" width={400} height={300} className="mx-auto rounded shadow" />
      <p className="mt-4">Our cricket ball is hand-stitched and perfect for professional matches.</p>
      <p className="text-green-600 font-bold mt-3 text-xl">$10</p>
    </div>
  );
};

export default BallPage;
