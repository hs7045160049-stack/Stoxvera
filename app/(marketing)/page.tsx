import { Navbar } from "@/components/navbar";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-8">
      <Navbar />
      <section className="glass p-10 space-y-5">
        <h1 className="text-5xl font-black">Precision Trading Advisory for Serious Investors</h1>
        <p className="text-white/70">Live stock signals, advisor chat, subscription plans, and market intelligence in one premium dashboard.</p>
      </section>
    </main>
  );
}
