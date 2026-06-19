
import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const features = [
  { label: "We focus on results" },
  { label: "We are flexible" },
  { label: "Competitive rates" },
  { label: "Solid customer testimonials" },
];

const WhyChooseUsSection = () => {
  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden" style={{ background: "linear-gradient(135deg, #f8faff 0%, #f0f4ff 40%, #fdf6f0 100%)" }}>
      {/* Geometric background line design */}
  

      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 relative z-10">
        {/* Left: Text Content */}
        <div className="flex-1 max-w-xl">
          <h3 className="text-sm font-bold mb-2 tracking-widest uppercase text-blue-600">
            WHY CHOOSE US
          </h3>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            Extensive Experience In <br />
            Delivering Solutions For <br />
            Diverse Needs
          </h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            With our solutions, your business can navigate the digital landscape with confidence and agility. Choose us to be your trusted partner in your journey towards digital transformation and business excellence.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((feature) => (
              <div key={feature.label} className="flex items-center gap-3 group">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border-2 border-dashed border-blue-300 bg-blue-50 text-blue-700 transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-100">
                  <FaCheckCircle className="text-blue-600 text-lg" />
                </span>
                <span className="font-semibold text-slate-800 group-hover:text-blue-700 transition-colors duration-200">
                  {feature.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Video with SVG Mask */}
        <div className="flex-1 flex justify-center items-center relative">
          {/* Outer decorative ring - subtle glow effect */}
          <div className="absolute inset-0 w-full max-w-[460px] mx-auto aspect-[5/4] rounded-[60%_40%_50%_50%/40%_45%_55%_60%] bg-gradient-to-tr from-blue-200/40 via-transparent to-indigo-200/40 blur-2xl -z-10" />
          
          <div className="relative">
            {/* SVG Mask Path */}
            <svg
              viewBox="0 0 500 400"
              className="absolute w-full h-full inset-0 pointer-events-none z-10"
              preserveAspectRatio="none"
            >
              <defs>
                <clipPath id="videoClipPath">
                  <path d="M50,50 Q250,0 450,50 Q500,200 450,350 Q250,400 50,350 Q0,200 50,50 Z" />
                </clipPath>
              </defs>
              <path
                d="M50,50 Q250,0 450,50 Q500,200 450,350 Q250,400 50,350 Q0,200 50,50 Z"
                fill="none"
                stroke="#b3c6e6"
                strokeWidth="24"
              />
            </svg>

            {/* Video Element with Clip Path */}
            <div className="w-[420px] h-[340px] md:w-[460px] md:h-[370px] relative overflow-hidden rounded-[120px_180px_160px_140px/140px_120px_180px_160px] shadow-2xl">
              <video
                src="/video/why.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  clipPath:
                    "path('M50,50 Q250,0 450,50 Q500,200 450,350 Q250,400 50,350 Q0,200 50,50 Z')",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
