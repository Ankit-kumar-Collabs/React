import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-24">
        <section id="about" className="rounded-3xl bg-white shadow-lg p-8">
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <div>
              <span className="inline-block rounded-full bg-blue-100 text-blue-700 px-4 py-1 text-sm font-semibold mb-4">
                About Softcrayons
              </span>
              <h2 className="text-3xl font-bold mb-4">
                Building tech careers with practical training.
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Softcrayons is a beginner-friendly tech training hub. We help students learn web
                development, UI/UX design, and digital skills with real projects, expert mentors,
                and placement support.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Start with simple React, HTML, CSS, and grow into full-stack development at your own pace.
              </p>
            </div>
            <div className="rounded-3xl bg-blue-50 p-8">
              <h3 className="text-xl font-semibold text-blue-700 mb-3">Why choose us?</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="rounded-xl bg-white p-4 shadow-sm">Hands-on live projects for beginners.</li>
                <li className="rounded-xl bg-white p-4 shadow-sm">Friendly mentors and step-by-step guidance.</li>
                <li className="rounded-xl bg-white p-4 shadow-sm">Focus on job-ready skills and portfolio work.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="services" className="rounded-3xl bg-white shadow-lg p-8">
          <div className="text-center mb-10">
            <span className="inline-block rounded-full bg-slate-100 text-slate-700 px-4 py-1 text-sm font-semibold">
              Our Courses
            </span>
            <h2 className="text-3xl font-bold mt-4">Popular beginner programs</h2>
            <p className="text-slate-600 mt-3 max-w-2xl mx-auto">
              Learn web development, design, and digital growth with easy-to-follow courses made for new learners.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-3">React Basics</h3>
              <p className="text-slate-600">Build interactive websites using React components, state, and props.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-3">UI/UX Design</h3>
              <p className="text-slate-600">Learn layout, color, and responsive design to make beautiful pages.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-3">Career Support</h3>
              <p className="text-slate-600">Receive guidance to build a portfolio and prepare for interviews.</p>
            </div>
          </div>
        </section>

        <section id="blog" className="rounded-3xl bg-white shadow-lg p-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-blue-100 text-blue-700 px-4 py-1 text-sm font-semibold">
              Latest Updates
            </span>
            <h2 className="text-3xl font-bold mt-4">Learning resources for beginners</h2>
            <p className="text-slate-600 mt-3 max-w-2xl mx-auto">
              Explore short articles, course updates, and tips to grow your skills faster.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <article className="rounded-3xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-2">React Project Ideas</h3>
              <p className="text-slate-600">Simple apps you can build to practice React in a real way.</p>
            </article>
            <article className="rounded-3xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-2">Design Tips</h3>
              <p className="text-slate-600">How to make your website look clean and modern.</p>
            </article>
            <article className="rounded-3xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-2">Career Path</h3>
              <p className="text-slate-600">Steps to move from beginner to job-ready developer.</p>
            </article>
          </div>
        </section>

        <section id="contact" className="rounded-3xl bg-white shadow-lg p-8">
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Get in touch with us</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Ready to start learning? Send us a message and we will help you choose the right course.
              </p>
              <div className="space-y-3 text-slate-600">
                <p><span className="font-semibold">Email:</span> info@softcrayons.com</p>
                <p><span className="font-semibold">Phone:</span> +91 8545012345</p>
                <p><span className="font-semibold">Location:</span> Noida, India</p>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-6">
              <form className="space-y-4">
                <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" type="text" placeholder="Your name" />
                <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" type="email" placeholder="Your email" />
                <textarea className="w-full rounded-2xl border border-slate-200 px-4 py-3 min-h-[120px]" placeholder="Your message"></textarea>
                <button className="w-full rounded-2xl bg-blue-600 text-white px-5 py-3 font-semibold hover:bg-blue-700">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default App
