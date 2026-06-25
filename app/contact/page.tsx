export default function ContactPage() {
  return (
    <section className="max-w-xl mx-auto py-12 px-6">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Do you want to get in touch? <span className="text-blue-500">?</span>
        </h1>
        <p className="text-slate-400">I'm always open to discussing new projects or opportunities.</p>
      </div>

      {/* Halkan waxaan ku darnay action-ka iyo method-ka */}
      <form action="https://formspree.io/f/xjgqkkpz" method="POST" className="space-y-6">
        
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Name</label>
          <input
            type="text"
            name="name" 
            id="name"
            placeholder="Enter your full name"
            className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email address"
            className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            required
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
          <textarea
            name="message"
            id="message"
            rows={5}
            placeholder="What would you like to discuss?"
            className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all"
        >
          Send
        </button>
      </form>
    </section>
  );
}