import React from "react";

function Header() {
  return (
    <section id="home" className="pt-24 bg-gradient-to-r from-blue-600 via-indigo-700 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24 grid gap-10 lg:grid-cols-2 items-center">
        <div>
          <span className="inline-block rounded-full bg-white/20 px-4 py-2 text-sm font-semibold tracking-wide text-white mb-6">
            Beginner friendly IT training
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Learn web development and launch your career with Softcrayons.
          </h1>
          <p className="text-slate-200 max-w-xl leading-relaxed mb-8">
            Join our beginner-level courses in React, UI/UX, and digital skills. Our classes are simple,
            practical, and made for first-time learners.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#about" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-blue-700 font-semibold shadow-lg hover:bg-slate-100">
              Learn More
            </a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-3 text-white font-semibold hover:bg-white/20">
              Contact Us
            </a>
          </div>
        </div>

        <div className="rounded-[2rem] bg-white/10 p-8 shadow-2xl backdrop-blur-xl border border-white/10">
          <div className="space-y-5">
            <div className="rounded-3xl bg-white/10 p-6">
              <h2 className="text-2xl font-semibold mb-2">What you learn</h2>
              <p className="text-slate-200 leading-relaxed">
                React basics, responsive design, and project-based learning to build confidence quickly.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/10 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-300 mb-3">Duration</p>
                <p className="text-xl font-semibold">8 Weeks</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-300 mb-3">Support</p>
                <p className="text-xl font-semibold">Mentor Help</p>
              </div>
            </div>
            <div className="rounded-3xl bg-white/10 p-5">
              <h3 className="text-lg font-semibold mb-2">Join a friendly community</h3>
              <p className="text-slate-200 leading-relaxed">
                Connect with learners, ask questions, and build real skills together.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Header;