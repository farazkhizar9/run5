import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">Welcome to Bat & Ball Store</h1>
      <p className="mb-6">Find the best cricket bats and balls at affordable prices.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-4 border rounded-lg shadow">
          <Image src="/q.jpeg" alt="Bat" width={300} height={200} className="mx-auto rounded" />
          <h2 className="text-xl font-semibold mt-2">Cricket Bat</h2>
          <p className="mt-1">High-quality wooden bat for professional play.</p>
          <p className="text-green-600 font-bold mt-2">$50</p>
        </div>

        <div className="p-4 border rounded-lg shadow">
          <Image src="/ff.jpeg" alt="Ball" width={300} height={200} className="mx-auto rounded" />
          <h2 className="text-xl font-semibold mt-2">Cricket Ball</h2>
          <p className="mt-1">Durable leather ball for long matches.</p>
          <p className="text-green-600 font-bold mt-2">$10</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
