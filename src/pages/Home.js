import React from 'react';
import { motion } from 'framer-motion';
import background from '../assets/background.png';

function Home() {
  return (
    <section
      id="home"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
      }}
      className="flex flex-col justify-center items-center text-center px-4"
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          className="bg-black bg-opacity-50 p-8 rounded-xl max-w-xl w-full"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 style={{ color: 'white' }} className="text-5xl font-bold mb-2">
            Hi, I'm Matthew Hemenway
          </h1>
        </motion.div>
        <motion.div
          className="bg-black bg-opacity-50 p-6 rounded-xl max-w-xl w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <p style={{ color: 'white' }} className="text-xl">
            Digital Media Major at UCF | Marketing Minor | CWEP Intern at Lockheed Martin
          </p>
        </motion.div>
        <motion.button
  onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
  className="mt-4 px-6 py-3 bg-blue-500 rounded-full hover:bg-blue-600 transition"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 1, duration: 0.8 }}
>
  See My Work
</motion.button>
      </div>
    </section>
  );
}

export default Home;