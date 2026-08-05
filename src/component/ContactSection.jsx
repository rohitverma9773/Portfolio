export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-[#060606] text-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-8">
          <h3 className="text-3xl font-semibold">Get in touch</h3>
          <p className="mt-2 text-zinc-400">Available for freelance projects and collaborations. 6 months experience as Graphic Designer at Kreativan Technology.</p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <div className="text-sm text-zinc-400">Email</div>
            <div className="font-medium">vrohitkumar18@gmail.com</div>

            <div className="mt-6 text-sm text-zinc-400">Phone</div>
            <div className="font-medium">+91 966186840</div>

            <div className="mt-6 text-sm text-zinc-400">Location</div>
            <div className="font-medium">Chandigarh, India</div>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input className="w-full rounded-md bg-[#0b0b0b] border border-white/10 px-4 py-3" placeholder="Your name" />
            <input className="w-full rounded-md bg-[#0b0b0b] border border-white/10 px-4 py-3" placeholder="Your email" />
            <textarea className="w-full rounded-md bg-[#0b0b0b] border border-white/10 px-4 py-3" rows="4" placeholder="How can I help?" />
            <div>
              <button className="inline-flex items-center rounded-md bg-lime-400 px-5 py-3 font-medium text-black">Send message</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
