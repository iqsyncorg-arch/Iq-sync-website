import React, { useRef, useEffect } from 'react';


export default function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.warn("Autoplay attempt prevented:", error);
        });
      }
    }
  }, []);

  return (
    <section className="relative pt-32 pb-16 overflow-hidden">
      {/* Background radial gradient glow */}
      <div className="ambient-glow-top" />
      <div className="ambient-glow-purple top-20 -left-20" />
      <div className="ambient-glow-blue top-40 -right-20" />

      {/* Hero Header Content */}
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          


          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            Build Smarter. Automate Faster. <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-purple-300 via-indigo-200 to-blue-400 bg-clip-text text-transparent">
              Grow Without Limits.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-400 font-normal max-w-3xl leading-relaxed mb-10">
            Empower your business with AI-powered software development, intelligent automation, and scalable digital solutions tailored to your goals.
          </p>


        </div>
      </div>

      {/* Hero Full-Width End-to-End Looping Video with Seamless Color Gradient Fade */}
      <div className="relative w-full mt-2 overflow-hidden">
        {/* Top Gradient Fade to remove sharp color boundary */}
        <div className="absolute top-0 left-0 right-0 h-32 sm:h-48 bg-gradient-to-b from-[#06070B] via-[#06070B]/60 to-transparent z-10 pointer-events-none" />
        
        {/* Bottom Gradient Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 sm:h-48 bg-gradient-to-t from-[#06070B] via-[#06070B]/60 to-transparent z-10 pointer-events-none" />

        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto object-cover block"
        >
          <source
            src="https://res.cloudinary.com/dq6gr5zjc/video/upload/v1784623289/give_a_animation_video_of_this_yss0in.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}
