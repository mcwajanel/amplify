"use client";
import { useState } from "react";

export default function HomePage() {
  const [name, setName] = useState("");

  const sayHello = async () => {
    const res = await fetch(`/api/hello?name=${encodeURIComponent(name)}`);
    const data = await res.json();
    alert(data.message);
  };

  return (
    <main className="flex flex-col items-center mt-20">
      <h1 className="text-2xl font-bold">Hello World with Next.js 14</h1>
      
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="mt-4 border border-gray-300 px-4 py-2 rounded w-64"
      />

      <button 
        onClick={sayHello}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Say Hello
      </button>
    </main>
  );
}
