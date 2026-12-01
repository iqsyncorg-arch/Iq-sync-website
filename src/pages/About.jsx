import React from 'react';
import { Brain, Rocket, Network, TrendingUp, ArrowUpRight } from 'lucide-react';
import whoWeAreImg from '../assets/who-we-are.jpg';

const HERO_IMAGE =
  'https://res.cloudinary.com/dq6gr5zjc/image/upload/v1784631130/ChatGPT_Image_Jul_21_2026_04_20_30_PM_ymphpn.png';

/* Site theme: hero gradient (purple → indigo → blue) + lime green accent */
const GRADIENT = 'bg-gradient-to-r from-purple-300 via-indigo-200 to-blue-400';
const GRADIENT_TEXT = `${GRADIENT} bg-clip-text text-transparent`;
const LIME = '#D4FF38';

const drivers = [
  {
    icon: Brain,
    title: 'Think Intelligent',
    desc: 'Use AI and modern technology to make complex things simpler.',
  },
  {
    icon: Rocket,
    title: 'Build Fearlessly',
    desc: 'Turn bold ideas into real products that solve meaningful problems.',
  },
  {
    icon: Network,
    title: 'Connect Everything',
    desc: 'Bring people, data, systems, and workflows together.',
  },
  {
    icon: TrendingUp,
    title: 'Grow Without Limits',
    desc: 'Create flexible digital solutions designed to evolve with your business.',
  },
];

function goToConnect(e) {
  e.preventDefault();
  window.history.pushState({}, '', '/#connect');
  window.dispatchEvent(new PopStateEvent('popstate'));
}

function Eyebrow({ children }) {
  return (
    <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-slate-300 mb-4">
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: LIME }} />
      {children}
    </p>
  );
}

export default function About() {
  return (
    <main className="bg-[#06070B] text-white">
      {/* Intro */}
      <section
        id="about-content"
        aria-label="About IQ Sync"
        className="relative overflow-hidden pt-36 sm:pt-44 pb-20"
      >
        {/* Subtle Ambient Glows */}
        <div className="ambient-glow-top opacity-50" />
        <div className="ambient-glow-purple top-10 -left-20 opacity-30" />
        <div className="ambient-glow-blue top-24 -right-20 opacity-30" />

        <div className="container relative z-10">
          <div className="max-w-[1300px]">
            <h1 className="type-lead mb-6">
              We don't just build technology.{' '}
              <span className={GRADIENT_TEXT}>We build what's next.</span>
            </h1>
            <p className="type-body mb-8">
              Ideas are everywhere. Turning them into something extraordinary is what we do.
            </p>
            <p
              className="inline-block text-[11px] sm:text-xs font-bold tracking-[0.3em] uppercase rounded-full px-5 py-2.5 border"
              style={{ color: LIME, borderColor: `${LIME}4D`, backgroundColor: `${LIME}0D` }}
            >
              Think Smarter. Build Better. Move Forward.
            </p>
          </div>
        </div>
      </section>

      {/* 1. Who We Are */}
      <section className="py-24 border-t border-white/5">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image */}
          <div className="lg:col-span-5 relative group">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/[0.02] shadow-2xl">
              <img
                src={whoWeAreImg}
                alt="IQ Sync engineers and designers collaborating in innovation lab"
                className="w-full h-auto aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06070B]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-white/90 bg-slate-950/70 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-2.5">
                <span className="font-semibold tracking-wide">Engineering &amp; Innovation</span>
                <span className="flex items-center gap-1.5 text-xs text-[#D4FF38]">
                  <span className="w-2 h-2 rounded-full bg-[#D4FF38] animate-pulse" />
                  Building Live
                </span>
              </div>
            </div>
            {/* Ambient decorative glow behind image */}
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/10 via-indigo-500/10 to-blue-500/10 rounded-[36px] blur-2xl -z-10 opacity-70 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-7 space-y-6">
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="type-heading">
              Technology moves fast. <span className={GRADIENT_TEXT}>We help you move faster.</span>
            </h2>
            <div className="space-y-6 type-body pt-2">
              <p>
                <span className="text-white font-medium">IQ Sync</span> is a technology company focused on
                turning ambitious ideas into powerful digital experiences.
              </p>
              <p>
                From intelligent AI solutions and custom software to mobile applications and business platforms,
                we bring ideas, technology, and people together to solve real problems.
              </p>
              <p className="text-white border-l-2 pl-4" style={{ borderColor: LIME }}>
                We believe the future belongs to those who build it — and we're here to help make that happen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What Drives Us */}
      <section className="py-24 border-t border-white/5">
        <div className="container">
          <div className="max-w-2xl mb-14">
            <Eyebrow>What Drives Us</Eyebrow>
            <h2 className="type-heading">
              Four principles. <span className={GRADIENT_TEXT}>One standard.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {drivers.map(({ icon: Icon, title, desc }, i) => (
              <article
                key={title}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300/40 hover:bg-white/[0.05]"
              >
                <span className="absolute top-8 right-8 text-sm font-bold" style={{ color: LIME }}>
                  0{i + 1}
                </span>
                <div className={`w-12 h-12 rounded-xl ${GRADIENT} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                  <Icon className="w-6 h-6 text-slate-950" />
                </div>
                <h3 className="type-heading mb-3">{title}</h3>
                <p className="type-body">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Mission */}
      <section className="py-24 border-t border-white/5">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0B0A19] to-[#05050C] p-10 sm:p-16 text-center">
            <div className="absolute -top-32 right-0 w-[400px] h-[400px] bg-purple-500/15 rounded-full blur-[110px] pointer-events-none" />
            <div className="absolute -bottom-32 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[110px] pointer-events-none" />
            <div className="relative">
              <Eyebrow>Our Mission</Eyebrow>
              <h2 className="type-heading mb-6">
                Make the impossible <span className={GRADIENT_TEXT}>feel inevitable.</span>
              </h2>
              <p className="type-body max-w-4xl mx-auto">
                Our mission is to make advanced technology practical, accessible, and impactful — empowering
                businesses and innovators to transform the way they work, create, and grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. The Future Is Connected */}
      <section className="py-24 border-t border-white/5">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <Eyebrow>The Future Is Connected</Eyebrow>
            <div className="flex flex-wrap gap-3 mb-6">
              {['AI', 'Software', 'Automation', 'Innovation'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] text-sm font-semibold text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="type-heading">
              One vision. <span style={{ color: LIME }}>Infinite possibilities.</span>
            </h2>
          </div>
          <p className="type-body">
            IQ Sync is built on a simple belief: technology is most powerful when everything works together.
            We're building toward a future where digital tools do more, workflows feel effortless, and ideas
            have no limits.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/5">
        <div className="container text-center max-w-3xl">
          <Eyebrow>Let's Build The Future</Eyebrow>
          <h2 className="type-heading mb-6">
            Your next big idea <span className={GRADIENT_TEXT}>starts here.</span>
          </h2>
          <p className="type-body mb-10">
            Have a challenge to solve or an idea worth building? Let's turn it into something real.
          </p>
          <a
            href="/#connect"
            onClick={goToConnect}
            className="bg-[#D4FF38] hover:bg-[#C2F028] text-slate-950 font-extrabold text-xs uppercase tracking-widest px-7 py-3.5 rounded-full inline-flex items-center gap-2.5 shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <span>Let's Talk</span>
            <span className="w-6 h-6 rounded-full bg-slate-950 text-white flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </section>

      {/* Stage image — now placed below the content */}
      <section className="about-hero" aria-label="IQ Sync on stage">
        <img
          src={HERO_IMAGE}
          alt="IQ Sync presented on stage"
          className="about-hero__image"
        />
      </section>
    </main>
  );
}
