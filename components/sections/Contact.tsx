export default function Contact() {
  return (
    <section
      id="contact"
      className="py-16 px-4"
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-secondary">
          Get in <span className="text-primary">Touch</span>
        </h2>
        <form className="space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-primary hover:bg-accent text-secondary font-bold py-3 rounded-lg transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}
