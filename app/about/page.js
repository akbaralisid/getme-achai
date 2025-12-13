

import React from "react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          About Get Me A Chai
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Get Me A Chai is a simple and modern platform that allows creators,
          developers, and artists to receive support or payments directly from
          their audience. Inspired by “buy me a coffee”, our goal is to provide
          Indian creators with a lightweight, fast, and secure way to collect
          chai contributions ☕.
        </p>

        {/* Section 2 */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Why Get Me A Chai?
          </h2>

          <ul className="list-disc pl-6 text-gray-600 space-y-2">
            <li>Simple and clean UI—no clutter, no ads.</li>
            <li>Supports Indian payment gateways like Razorpay.</li>
            <li>Instant setup—create a page and start receiving chai.</li>
            <li>Perfect for students, creators, developers, and freelancers.</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Our Mission
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We aim to empower Indian creators by giving them a smooth and
            transparent way to receive micro-payments. Whether it’s supporting a
            student writing code, an artist sketching online, or a small
            creator building side projects—every chai counts!
          </p>
        </div>

        {/* Footer section */}
        <div className="mt-14 p-6 bg-white rounded-xl shadow-md">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Built with ❤️ in India
          </h3>
          <p className="text-gray-600">
            Get Me A Chai is built using Next.js, Tailwind CSS, and modern web
            technologies to ensure fast performance and a seamless user
            experience.
          </p>
        </div>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'About - get me a chai ',
  description: '...',
}