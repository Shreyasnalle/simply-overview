import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-semibold">Hello from Next.js</h1>
      <button
        className="rounded-full border px-4 py-2"
        onClick={() => setCount(count + 1)}
      >
        Clicked {count} times
      </button>
    </main>
  );
}
