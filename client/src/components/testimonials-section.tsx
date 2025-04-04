"use client";

import { motion } from "framer-motion";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="container mx-auto px-4 text-center">
        <motion.h2
          className="text-3xl font-bold mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          What Our Clients Say
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            className="p-6 border rounded-lg shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <p>
              "This AI solution revolutionized our medical data analysis, making our work more efficient and insightful."
            </p>
            <span className="mt-4 block font-semibold">Dr. Jane Doe</span>
          </motion.div>
          <motion.div
            className="p-6 border rounded-lg shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <p>
              "An indispensable tool for our hospital. The analytics and real-time monitoring are top-notch."
            </p>
            <span className="mt-4 block font-semibold">Dr. John Smith</span>
          </motion.div>
          <motion.div
            className="p-6 border rounded-lg shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <p>
              "Excellent integration and intuitive interface. Our data management has never been better."
            </p>
            <span className="mt-4 block font-semibold">Dr. Emily Clark</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
