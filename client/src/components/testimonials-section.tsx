"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Testimonial {
  name: string;
  location: string;
  quote: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Dr. Emily Wong",
    location: "Singapore, Asia",
    quote:
      "“This AI-driven platform has dramatically improved our diagnostic accuracy and efficiency.”",
    image: "/assets/feedback1.jpg",
  },
  {
    name: "Dr. John Smith",
    location: "Houston, USA",
    quote:
      "“The insights we get are unmatched—our team has saved countless hours analyzing complex medical data.”",
    image: "/assets/feedback1.jpg",
  },
  {
    name: "Dr. Michel Dupont",
    location: "Paris, France",
    quote:
      "“Remarkably easy to integrate. We’ve seen a significant improvement in patient outcomes.”",
    image: "/assets/feedback1.jpg",
  },
  {
    name: "Dr. Aiko Tanaka",
    location: "Tokyo, Japan",
    quote:
      "“I appreciate how user-friendly and customizable this AI solution is. It fits perfectly into our workflow.”",
    image: "/assets/feedback1.jpg",
  },
  {
    name: "Dr. Angela Rossi",
    location: "Milan, Italy",
    quote:
      "“It’s a game-changer for our research department, speeding up data analysis like never before.”",
    image: "/assets/feedback1.jpg",
  },
  {
    name: "Dr. David Brown",
    location: "New York, USA",
    quote:
      "“The real-time analytics have made it easier for us to make informed decisions quickly.”",
    image: "/assets/feedback1.jpg",
  },
  {
    name: "Dr. Ana Martins",
    location: "Lisbon, Portugal",
    quote:
      "“We love how the AI highlights key findings in our large data sets. Highly recommend.”",
    image: "/assets/feedback1.jpg",
  },
  {
    name: "Dr. Rohan Gupta",
    location: "Delhi, India",
    quote:
      "“Our administrative tasks have been drastically reduced, letting us focus on patient care.”",
    image: "/assets/feedback1.jpg",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          What Our Doctors Say
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {testimonials.map((testimonial, idx) => {
            // Adjust spans for a bento box layout.
            // For example, first testimonial is larger; the fourth spans two columns.
            let colSpan = "md:col-span-1";
            let rowSpan = "";
            if (idx === 0) {
              colSpan = "md:col-span-2";
              rowSpan = "md:row-span-2";
            } else if (idx === 3) {
              colSpan = "md:col-span-2";
            }

            return (
              <motion.div
                key={idx}
                className={`bg-white border rounded-lg p-6 shadow hover:shadow-lg transition-shadow ${colSpan} ${rowSpan}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-gray-700">{testimonial.quote}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
