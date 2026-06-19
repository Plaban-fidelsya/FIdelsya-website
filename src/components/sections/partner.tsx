import  { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const partners = [
  { name: "Google", src: "/image/Premium%20Partners/1.png" },
  { name: "Microsoft", src: "/image/Premium%20Partners/2.png" },
  { name: "Amazon AWS", src: "/image/Premium%20Partners/3.png" },
  { name: "Salesforce", src: "/image/Premium%20Partners/4.png" },
];

// Duplicate partners for infinite scroll effect (5+ partners for smooth loop)
const extendedPartners = [...partners, ...partners, ...partners];

const Partners = () => {
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });
  const scrollContainerRef = useRef(null);

  // Auto-scroll animation
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || isPaused) return;

    let animationId;
    let startTime;
    const duration = 25000; // 25 seconds for full loop

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / duration;
      
      // Calculate scroll position
      const scrollWidth = container.scrollWidth / 3; // Since we duplicated 3 times
      const maxScroll = scrollWidth;
      const scrollPosition = (progress % 1) * maxScroll;
      
      container.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [isPaused]);

  // Reset scroll when reaching the end
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (container.scrollLeft >= maxScroll - 100) {
        container.scrollLeft = 0;
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-20 overflow-hidden relative"
      style={{
        background: "linear-gradient(135deg, #f8faff 0%, #eef2ff 30%, #fdf6f0 70%, #faf5ff 100%)",
      }}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-blue-500/5"
            style={{
              width: Math.random() * 100 + 20,
              height: Math.random() * 100 + 20,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Section Header with Modern Design */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-12 h-px bg-gradient-to-r from-transparent to-blue-400" />
            <span className="text-sm font-medium text-blue-600 uppercase tracking-wider">
              Trusted Partners
            </span>
            <span className="w-12 h-px bg-gradient-to-l from-transparent to-blue-400" />
          </div>

          <p className="text-slate-600 mt-3 max-w-2xl mx-auto text-sm md:text-base">
            Proudly partnered with industry leaders to deliver exceptional solutions
          </p>
        </motion.div>

        {/* Infinite Scroll Partner Cards */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#f8faff] to-transparent z-10 pointer-events-none md:block hidden" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#faf5ff] to-transparent z-10 pointer-events-none md:block hidden" />

          {/* Scroll Container */}
          <div
            ref={scrollContainerRef}
            className="overflow-x-auto scrollbar-hide py-4"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            <div className="flex gap-6 px-4 min-w-max">
              {extendedPartners.map((partner, index) => (
                <motion.div
                  key={`${partner.name}-${index}`}
                  variants={itemVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  className="group flex-shrink-0"
                  style={{
                    animationDelay: `${index * 30}ms`,
                  }}
                >
                  <div
                    className="relative w-[160px] md:w-[200px] h-[100px] md:h-[120px] bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100/50 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden group-hover:scale-105 group-hover:border-blue-200"
                  >
                    {/* Animated gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-50/0 via-blue-50/0 to-indigo-50/0 group-hover:from-blue-50/30 group-hover:via-blue-50/20 group-hover:to-indigo-50/30 transition-all duration-500" />
                    
                    {/* Glow effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-400/0 via-indigo-400/0 to-purple-400/0 group-hover:from-blue-400/10 group-hover:via-indigo-400/10 group-hover:to-purple-400/10 rounded-2xl blur-xl transition-all duration-500" />

                    {/* Card content */}
                    <div className="relative flex items-center justify-center w-full h-full p-4">
                      <img
                        src={partner.src}
                        alt={partner.name}
                        className="max-h-12 md:max-h-14 w-auto object-contain transition-all duration-300 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                      />
                    </div>

                    {/* Tooltip on hover */}
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="text-xs font-medium text-blue-600 bg-white px-3 py-1 rounded-full shadow-md whitespace-nowrap">
                        {partner.name}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scroll indicator dots */}
          <div className="flex justify-center gap-2 mt-6">
            {partners.map((_, index) => (
              <motion.div
                key={index}
                className="w-2 h-2 rounded-full bg-blue-400/30"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 2,
                  delay: index * 0.3,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Custom scrollbar hide styles */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default Partners;