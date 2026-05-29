import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section
  id="home"
  className="relative min-h-screen flex items-center justify-center overflow-hidden px-6"
>
      
      <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-purple-600/30 blur-3xl"></div>
      <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-cyan-500/30 blur-3xl"></div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center max-w-4xl"
      >
        <p className="text-purple-400 font-medium mb-6 tracking-wider uppercase">
          Full Stack Developer
        </p>

        <h1 className="text-6xl md:text-8xl font-extrabold leading-tight">
          <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
            Prabhav Badhani
          </span>
        </h1>

        <div className="mt-6 h-12 text-2xl md:text-4xl font-semibold text-white">
          <TypeAnimation
            sequence={[
              "React Developer",
              2000,
              "AI Powered Developer",
              2000,
              "Frontend Engineer",
              2000,
              "Full Stack Developer",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </div>

        <p className="mt-8 text-lg text-gray-400 max-w-2xl mx-auto leading-8">
          Building modern web applications, AI-powered products and premium
          digital experiences using React, JavaScript, Python and modern web technologies.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-600 font-medium hover:scale-105 transition">
            View Projects
          </button>

          <button className="px-8 py-4 rounded-2xl border border-zinc-700 hover:border-purple-500 transition">
            Contact Me
          </button>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;