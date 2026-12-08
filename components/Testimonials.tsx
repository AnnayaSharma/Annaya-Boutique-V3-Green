'use client';

import React from 'react';
import Image from 'next/image';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    name: "Ananya Sharma",
    role: "Bride-to-be",
    avatar: "/5.jpg",
    text: "The Royal Emerald collection made my dream wedding look a reality. The craftsmanship is truly unparalleled.",
  },
  {
    id: 2,
    name: "Rohan Mehta",
    role: "Software Engineer",
    avatar: "/1.jpg",
    text: "Bought a Banarasi silk saree as an anniversary gift for my wife. She loved the weave and rich emerald finish.",
  },
  {
    id: 3,
    name: "Meera Reddy",
    role: "Architect",
    avatar: "/3.jpg",
    text: "Elegant, sophisticated, and comfortable. Their sarees are a perfect blend of tradition and modern style.",
  },
  {
    id: 4,
    name: "Sanjana Gupta",
    role: "Doctor",
    avatar: "/2.jpg",
    text: "The quality of the fabric is exceptional. I felt like royalty wearing the Banarasi Silk saree.",
  },
  {
    id: 5,
    name: "Aditi Rao",
    role: "Entrepreneur",
    avatar: "/6.jpg",
    text: "Their customer service is as premium as their clothes. Highly recommended for bespoke bridal wear.",
  },
  {
    id: 6,
    name: "Arjun Nair",
    role: "Product Manager",
    avatar: "/4.jpg",
    text: "Ordered festive outfits for my mother and sister from Yazhali Collection. Delivery was quick and packaging felt luxurious.",
  },
  {
    id: 7,
    name: "Vikram Desai",
    role: "Business Owner",
    avatar: "/1.jpg",
    text: "The attention to detail in their zardozi and handloom pieces is unmatched. My go-to boutique for family wedding shopping.",
  },
  {
    id: 8,
    name: "Nisha Verma",
    role: "Model",
    avatar: "/5.jpg",
    text: "Walking for Yazhali Collection was an honor. Their designs are truly pieces of art.",
  },
  {
    id: 9,
    name: "Divya Kapoor",
    role: "HR Director",
    avatar: "/2.jpg",
    text: "Picked up a lehenga for my sister's wedding and it was the star of the evening!",
  },
  {
    id: 10,
    name: "Amrita Kaur",
    role: "Chef",
    avatar: "/3.jpg",
    text: "The colors are vibrant and stay true to what's shown online. A wonderful shopping experience.",
  },
  {
    id: 11,
    name: "Karthik Iyer",
    role: "Financial Analyst",
    avatar: "/4.jpg",
    text: "Surprised my fiancée with a lehenga from Yazhali Collection — the colour and craftsmanship exceeded our expectations.",
  },
  {
    id: 12,
    name: "Tara Malhotra",
    role: "Influencer",
    avatar: "/6.jpg",
    text: "The Royal Emerald collection is a masterpiece. I've never felt more confident in ethnic wear.",
  }
];

const TestimonialCard = ({ t }: { t: typeof TESTIMONIALS[0] }) => {
  return (
    <div
      className="w-[300px] lg:w-[400px] bg-white rounded-3xl p-6 shadow-sm border border-emerald-900/5 hover:shadow-xl transition-all duration-500 group relative"
    >
      <Quote className="absolute top-6 right-6 text-emerald-950/5 group-hover:text-luxury-gold/20 transition-colors" size={40} />

      <div className="flex items-center gap-4 mb-4">
        <Image
          src={t.avatar}
          alt={t.name}
          width={48}
          height={48}
          className="w-12 h-12 rounded-full object-cover shrink-0 border-2 border-emerald-100 shadow-sm"
        />
        <div>
          <h4 className="text-sm font-bold text-emerald-950">{t.name}</h4>
          <p className="text-[10px] font-medium text-emerald-700/60 uppercase tracking-widest">{t.role}</p>
        </div>
      </div>

      <p className="text-sm text-emerald-950/80 leading-relaxed">
        &quot;{t.text}&quot;
      </p>
    </div>
  );
};

const Testimonials: React.FC = () => {
  return (
    <section className="mt-5 mb-5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 mb-12 flex flex-col items-center text-center">
        <span className="text-luxury-gold text-xs font-bold uppercase tracking-[0.4em] mb-4">
          Voices of Luxury
        </span>
        <h2 className="text-3xl lg:text-5xl font-serif font-bold text-emerald-950">
          Loved by our Patrons
        </h2>
      </div>

      <div className="overflow-x-auto no-scrollbar pb-12">
        <div className="grid grid-rows-3 grid-flow-col gap-6 px-4 lg:px-8 w-max">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.id} t={t} />
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 lg:px-8 mb-12 flex flex-col items-center text-center">
        <span className="text-luxury-gold text-xs font-bold uppercase tracking-[0.4em] mb-4">
          Client Reviews & Feedback!
        </span>
        <h2 className="text-3xl lg:text-5xl font-serif font-bold text-emerald-950">
          My Customer&apos;s Happiness is my Earning!
        </h2>
      </div>
    </section>
  );
};

export default Testimonials;
