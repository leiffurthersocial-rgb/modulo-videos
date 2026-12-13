import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About Modulo Videos.",
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl pt-8 sm:pt-16">
      <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">About</h1>
      <p className="mt-8 text-lg leading-relaxed text-muted">
        Modulo Videos is a small, growing library of videos made with AI. Each piece starts as an idea
        shaped in conversation with Claude and is brought to life with tools like Runway and others. Every
        entry lists the tools behind it, so you can see how it was made.
      </p>
    </div>
  );
}
