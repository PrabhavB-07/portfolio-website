function Contact() {
  return (
    <section
  id="contact"
  className="py-32 px-6"
>
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">
          Contact Me
        </h2>

        <p className="text-center text-gray-400 mb-12">
          Let's build something amazing together.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-center">
            <h3 className="font-semibold mb-2">📧 Email</h3>
            <p className="text-gray-400 text-sm">
              badhaniprabhav329@gmail.com
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-center">
            <h3 className="font-semibold mb-2">💻 GitHub</h3>
            <p className="text-gray-400 text-sm">
              github.com/PrabhavB-07
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-center">
            <h3 className="font-semibold mb-2">🔗 LinkedIn</h3>
            <p className="text-gray-400 text-sm">
             linkedin.com/in/prabhav-badhani-5700222a3
            </p>
          </div>
        </div>

        <form className="space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 outline-none"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 outline-none"
          />

          <button
            type="submit"
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:scale-105 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;