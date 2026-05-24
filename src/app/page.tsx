"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Cafe data from coffe shop detail.txt
const cafeData = {
  name: "ANKA",
  tagline: "We love sharing stories through a cup of coffee.",
  location: "Jl. Buluh Indah No.88B, Pemecutan Kaja, Kec. Denpasar Utara, Kota Denpasar, Bali 80111",
  mapsLink: "https://maps.google.com/?q=Jl.+Buluh+Indah+No.88B,+Pemecutan+Kaja,+Kec.+Denpasar+Utara,+Kota+Denpasar,+Bali+80111",
  menuItems: [
    { name: "Roasted Bolognese w/ Smoke Oil", price: "Rp 38.000", category: "food" },
    { name: "Garlic Butter Carbonara", price: "Rp 35.000", category: "food" },
    { name: "Tropi Frutty", price: "Rp 22.000", category: "drink" },
    { name: "Classic Espresso Tonic", price: "Rp 25.000", category: "drink" },
    { name: "Brûlée Toast", price: "Rp 28.000", category: "food" },
    { name: "Coco Coffee Cloud", price: "Rp 24.000", category: "drink" },
    { name: "Coffee Cuba", price: "Rp 26.000", category: "drink" },
    { name: "Iced/Hot Matcha", price: "Rp 25.000", category: "drink" },
  ],
  testimonials: [
    {
      name: "Made",
      role: "College Student",
      text: "ANKA is my favorite spot for group study sessions. The atmosphere is so calming and the coffee is amazing!",
    },
    {
      name: "Ayu",
      role: "High School Student",
      text: "Finally a cafe with good WiFi and comfortable seating for studying. I come here almost every weekend.",
    },
    {
      name: "Ketut",
      role: "University Student",
      text: "The cozy vibes and great menu make this my go-to place for working on assignments with friends.",
    },
  ],
  hours: "Everyday, 8 AM - 10 PM",
  phone: "+62 812-3456-7890",
};

// Section component with scroll animation
function AnimatedSection({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById(id || "");
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [id]);

  return (
    <section
      id={id}
      className={`${className} ${isVisible ? "animate-fade-up" : "opacity-0"}`}
    >
      {children}
    </section>
  );
}

// WhatsApp Floating Button
function WhatsAppButton() {
  return (
    <a
      href="#contact"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-all hover:scale-110 hover:bg-[#20BA5C]"
      aria-label="Contact us on WhatsApp"
    >
      <svg
        className="h-8 w-8 text-white"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

export default function Home() {
  return (
    <main className="flex-1">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="#" className="font-serif text-2xl font-bold text-[#4A3728]">
            {cafeData.name}
          </a>
          <div className="hidden gap-8 md:flex">
            <a href="#about" className="text-sm font-medium text-[#4A3728] transition-colors hover:text-[#C47D5C]">
              About
            </a>
            <a href="#menu" className="text-sm font-medium text-[#4A3728] transition-colors hover:text-[#C47D5C]">
              Menu
            </a>
            <a href="#gallery" className="text-sm font-medium text-[#4A3728] transition-colors hover:text-[#C47D5C]">
              Gallery
            </a>
            <a href="#contact" className="text-sm font-medium text-[#4A3728] transition-colors hover:text-[#C47D5C]">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center bg-[#F5F0E8]">
        <div className="absolute inset-0">
          <Image
            src="/images/cafe interior 1.png"
            alt="ANKA Coffee Shop Interior"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F5F0E8]/80 via-[#F5F0E8]/90 to-[#F5F0E8]" />
        </div>
        <div className="relative z-10 px-4 text-center">
          <h1 className="mb-4 font-serif text-6xl font-bold text-[#4A3728] md:text-8xl animate-fade-in">
            {cafeData.name}
          </h1>
          <p className="mx-auto mb-8 max-w-xl text-lg font-medium text-[#6B4F3A] md:text-xl animate-fade-in delay-200">
            {cafeData.tagline}
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center animate-fade-in delay-300">
            <a
              href="#menu"
              className="rounded-full bg-[#4A3728] px-8 py-3 text-sm font-semibold text-white transition-all hover:bg-[#6B4F3A] hover:shadow-lg"
            >
              Explore Menu
            </a>
            <a
              href="#contact"
              className="rounded-full border-2 border-[#4A3728] px-8 py-3 text-sm font-semibold text-[#4A3728] transition-all hover:bg-[#4A3728] hover:text-white"
            >
              Visit Us
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="h-6 w-6 text-[#4A3728]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <AnimatedSection id="about" className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div className="relative">
              <div className="aspect-[4/5] relative rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/images/cafe interior 2.png"
                  alt="ANKA Cafe Atmosphere"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden aspect-square w-32 rounded-xl bg-[#C47D5C] p-4 md:block">
                <p className="text-center font-serif text-lg font-bold text-white">
                  Perfect for Study
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <span className="text-sm font-semibold uppercase tracking-wider text-[#C47D5C]">
                About Us
              </span>
              <h2 className="font-serif text-4xl font-bold text-[#4A3728] md:text-5xl">
                Your Cozy Study Companion in Bali
              </h2>
              <p className="leading-relaxed text-[#6B4F3A]">
                Located near many schools in the Denpasar area, ANKA is more than just a
                coffee shop — it&apos;s a second home for students seeking the perfect
                study environment. Our warm, inviting atmosphere provides the ideal
                backdrop for focused study sessions, group projects, and creative work.
              </p>
              <p className="leading-relaxed text-[#6B4F3A]">
                With comfortable seating, free high-speed WiFi, and a menu designed
                to keep you fueled throughout your study sessions, ANKA has become
                the preferred choice for high school and college students across Bali.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center">
                  <p className="font-serif text-3xl font-bold text-[#4A3728]">4K+</p>
                  <p className="text-sm text-[#6B4F3A]">Happy Students</p>
                </div>
                <div className="text-center">
                  <p className="font-serif text-3xl font-bold text-[#4A3728]">50+</p>
                  <p className="text-sm text-[#6B4F3A]">Menu Items</p>
                </div>
                <div className="text-center">
                  <p className="font-serif text-3xl font-bold text-[#4A3728]">5★</p>
                  <p className="text-sm text-[#6B4F3A]">Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Menu Section */}
      <AnimatedSection id="menu" className="bg-[#F5F0E8] py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#C47D5C]">
              Our Menu
            </span>
            <h2 className="mt-2 font-serif text-4xl font-bold text-[#4A3728] md:text-5xl">
              Featured Favorites
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#6B4F3A]">
              From aromatic coffee to delicious meals, our menu is crafted to fuel
              your study sessions and satisfy your cravings.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cafeData.menuItems.map((item, index) => (
              <div
                key={index}
                className="group rounded-xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F0E8]">
                  {item.category === "drink" ? (
                    <svg
                      className="h-8 w-8 text-[#4A3728]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="h-8 w-8 text-[#4A3728]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  )}
                </div>
                <h3 className="mb-2 font-semibold text-[#4A3728]">{item.name}</h3>
                <p className="text-lg font-bold text-[#C47D5C]">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Gallery Section */}
      <AnimatedSection id="gallery" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#C47D5C]">
              Gallery
            </span>
            <h2 className="mt-2 font-serif text-4xl font-bold text-[#4A3728] md:text-5xl">
              Our Space
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#6B4F3A]">
              Take a peek inside ANKA. Every corner is designed for comfort and creativity.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[3, 4, 5, 6, 7, 8, 1, 2].map((num, index) => (
              <div
                key={index}
                className={`relative overflow-hidden rounded-xl ${
                  index === 0 ? "aspect-[2/3] sm:col-span-2 sm:row-span-2" : "aspect-square"
                }`}
              >
                <Image
                  src={`/images/cafe interior ${num}.png`}
                  alt={`ANKA Cafe Interior ${num}`}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonials Section */}
      <AnimatedSection id="testimonials" className="bg-[#4A3728] py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#C47D5C]">
              Testimonials
            </span>
            <h2 className="mt-2 font-serif text-4xl font-bold text-white md:text-5xl">
              What Our Students Say
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {cafeData.testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="rounded-xl bg-white/10 p-8 backdrop-blur-sm"
              >
                <div className="mb-4 flex gap-1 text-[#C47D5C]">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mb-6 leading-relaxed text-white/90">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C47D5C]">
                    <span className="text-lg font-bold text-white">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-white/70">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Location & Contact Section */}
      <AnimatedSection id="contact" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#C47D5C]">
              Find Us
            </span>
            <h2 className="mt-2 font-serif text-4xl font-bold text-[#4A3728] md:text-5xl">
              Visit ANKA
            </h2>
          </div>
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Map */}
            <div className="relative h-[400px] overflow-hidden rounded-2xl shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.0394!2d115.2!3d-8.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwMzknMDAuMCJTIDExNcKwMTInMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ANKA Coffee Shop Location"
              />
            </div>
            {/* Contact Info */}
            <div className="flex flex-col justify-center space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F5F0E8]">
                  <svg
                    className="h-6 w-6 text-[#4A3728]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-[#4A3728]">Location</h3>
                  <p className="text-[#6B4F3A]">{cafeData.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F5F0E8]">
                  <svg
                    className="h-6 w-6 text-[#4A3728]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-[#4A3728]">Opening Hours</h3>
                  <p className="text-[#6B4F3A]">{cafeData.hours}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F5F0E8]">
                  <svg
                    className="h-6 w-6 text-[#4A3728]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-[#4A3728]">WhatsApp</h3>
                  <p className="text-[#6B4F3A]">{cafeData.phone}</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href={cafeData.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#4A3728] px-8 py-3 font-semibold text-white transition-all hover:bg-[#6B4F3A]"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    />
                  </svg>
                  Get Directions
                </a>
                <button
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-3 font-semibold text-white transition-all hover:bg-[#20BA5C]"
                  title="WhatsApp - Coming Soon"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp (Coming Soon)
                </button>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Footer */}
      <footer className="bg-[#2D2926] py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="text-center md:text-left">
              <h3 className="font-serif text-2xl font-bold text-white">{cafeData.name}</h3>
              <p className="mt-2 text-white/70">{cafeData.tagline}</p>
            </div>
            <div className="flex gap-4">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-white/20"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                </svg>
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-white/20"
                aria-label="TikTok"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="mt-8 border-t border-white/10 pt-8 text-center text-sm text-white/50">
            <p>© {new Date().getFullYear()} {cafeData.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </main>
  );
}