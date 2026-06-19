import { motion } from "framer-motion";
import { FaArrowRight, FaClock, FaBookOpen } from "react-icons/fa";
import SectionTitle from "../../title/SectionTitle.tsx";
import { useState } from "react";

// Image Component with loading state and fallback
function BlogImage({ src, alt, accent }) {
  const [imgError, setImgError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  if (imgError) {
    return (
      <div 
        className="h-56 w-full flex items-center justify-center p-6"
        style={{
          background: `linear-gradient(135deg, ${accent}22 0%, ${accent}55 100%)`
        }}
      >
        <div 
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg border border-white/20"
          style={{ background: accent }}
        >
          <FaBookOpen />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-56 w-full overflow-hidden bg-gray-100">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div 
            className="w-8 h-8 rounded-full border-4 border-t-transparent animate-spin"
            style={{ borderColor: `${accent}40`, borderTopColor: accent }}
          />
        </div>
      )}
      <img 
        src={src} 
        alt={alt}
        className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setImgError(true);
          setIsLoading(false);
        }}
      />
    </div>
  );
}

export default function BlogSection() {
  const posts = [
    {
      category: "AI Integration",
      date: "May 18, 2026",
      readTime: "5 min read",
      title: "Integrating Cognitive Engines: The Next Wave of SaaS Product Productivity",
      desc: "How large language models and custom vector databases are transforming business workflows and automation metrics.",
      accent: "#10B981",
      image: "/image/blogsaas.png",
    },
    {
      category: "Cloud Native",
      date: "May 10, 2026",
      readTime: "6 min read",
      title: "Demystifying Serverless Architecture: Scaling Without Friction",
      desc: "Why event-driven microservices built on serverless architectures are reducing operating costs and maintenance burdens.",
      accent: "#3B82F6",
      image: "/image/blogcloud.png",
    },
    {
      category: "UI/UX Motion",
      date: "Apr 28, 2026",
      readTime: "4 min read",
      title: "The Psychology of Web Transitions: Designing UI Elements That Convert",
      desc: "A study on how subtle framer-motion micro-interactions build digital trust and smooth client conversions.",
      accent: "#F4845F",
      image: "/image/blogui.png",
    },
  ];

  return (
    <section id="blog" className="section-pad" style={{ background: "linear-gradient(135deg, #f8faff 0%, #f0f4ff 40%, #fdf6f0 100%)" }}>
      <div className="container-custom">
        <SectionTitle 
          tag="Knowledge Hub"
          title="Insights &"
          highlight=" Tech Updates"
          subtitle="Explore the latest articles, design strategies, and engineering insights written by our senior developers."
          center={true}
        />

        {/* Blog Cards Grid */}
        <div className="grid-3 mt-12">
          {posts.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
              className="card-base flex flex-col justify-between hover:shadow-xl group overflow-hidden"
            >
              <BlogImage src={post.image} alt={post.title} accent={post.accent} />

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 text-xs font-semibold text-gray-400 mb-3">
                    <span 
                      className="font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                      style={{ color: post.accent, background: `${post.accent}12` }}
                    >
                      {post.category}
                    </span>
                  
                    <span className="flex items-center gap-1">
                      <FaClock className="text-[10px]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h4 className="font-heading font-bold text-gray-800 text-lg mb-2 line-clamp-2 leading-snug group-hover:text-orange-500 transition-colors">
                    {post.title}
                  </h4>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                    {post.desc}
                  </p>
                </div>

                {/* Read Button */}
        
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}