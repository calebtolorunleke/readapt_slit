import Link from "next/link";
import React from "react";
import Image from "next/image";

const page = () => {
  const navigation = [
    { label: "Ready-to-Wear", href: "#ready-to-wear" },
    { label: "Custom Design", href: "#custom-design" },
    { label: "Our Story", href: "#our-story" },
  ];
  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#242321]">
      <header className="absolute inset-x-0 top-0 z-10">
        <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-7 md:px-12">
          <Link href="/" className="text-2xl font-semibold tracking-[0.5em] ">
            JOKS
          </Link>
          <div className="hidden md:flex items-center gap-10">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs uppercase tracking-[0.16em] transition-opacity hover:opacity-60"
              >
                {item.label}
              </a>
            ))}
          </div>
          <Link href="#shop" className="text-xs uppercase tracking-[0.16em]">
            Shop
          </Link>
        </nav>
      </header>

      {/* campaign hero */}
      <section className="relative flex min-h-screen items-end overflow-hidden bg-[#77736c]">
        <Image
          src="/joks-campaigns.jpeg"
          alt="Joks Clothing luxury fashion campaign featuring elegant contemporary looks"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />{" "}
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-black/10" />
        <div className="relative z-[1] max-w-[1600px] px-6 pb-20 text-white md:px-12 md:pb-28">
          <p className="mb-5 text-[10px] uppercase tracking-[0.5em] md:text-xs">
            The Art of Dressing
          </p>
          <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] md:text-7xl lg:text-8xl ">
            Elegance in <br />
            Every Detail .
          </h1>

          <a
            href="#ready-to-wear"
            className="mt-9 inline-block border-b border-white/80 pb-2 text-xs uppercase tracking-[0.2em] transition-opacity hover:opacity-60"
          >
            Discover Joks
          </a>
        </div>
      </section>

      {/* two shopping experiences  */}
      <section className="grid gap-12 px-6 py-24 md:grid-cols-2 md:px-12 md:py-32">
        <div id="ready-to-wear">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-neutral-500">
            The Collection
          </p>
          <h2 className="font-serif text-4xl">Ready-to-Wear</h2>
          <a
            href="#shop"
            className="mt-5 inline-block text-xs uppercase tracking-widest underline-offset-8"
          >
            Explore Collection
          </a>
        </div>

        <div id="custom-design">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-neutral-500">
            Made for You
          </p>
          <h2 className="font-serif text-4xl">Custom Design</h2>
          <a
            href="#shop"
            className="mt-5 inline-block text-xs uppercase tracking-widest underline-offset-8"
          >
            Discover Bespoke
          </a>
        </div>
      </section>
    </main>
  );
};

export default page;
