import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import SectionTitle from "../../title/SectionTitle.tsx";

export default function TestimonialSection() {
  const testimonials = [
    {
      name: "R.K. Sahoo",
      role: "Technical Director",
      company: "Krishna Logistics",
      service: "Website Development (React.js + .NET Web API)",
      text: "Working with Fidelsya Technologies was a great experience. Their team developed a modern, scalable website that exceeded our expectations. From planning to deployment, they maintained excellent communication and delivered a fast, responsive, and user-friendly platform. We appreciate their technical expertise and commitment to quality.",
      rating: 5,
      avatarInitials: "RS",
      avatarBg: "linear-gradient(135deg, #3B82F6, #1D4ED8)",
    },
    {
      name: "Dr. B. Agrawala",
      role: "Founder & CEO",
      company: "Silver Stream Innovation",
      service: "Custom Desktop Application",
      text: "Fidelsya Technologies developed a custom desktop application tailored to our business requirements. Their team understood our workflow and delivered a reliable, efficient, and easy-to-use solution that significantly improved our daily operations. Their professionalism and attention to detail were outstanding.",
      rating: 5,
      avatarInitials: "BA",
      avatarBg: "linear-gradient(135deg, #EF4444, #B91C1C)",
    },
    {
      name: "Mr. Abhigyan C.",
      role: "Director",
      company: "One Wholesale Pvt. Ltd.",
      service: "Full-Stack Web Development",
      text: "The team successfully delivered our end-to-end web platform with excellent front-end and back-end integration. Their expertise in React.js and .NET technologies helped us build a secure, scalable, and high-performance solution. The project was completed on time with exceptional quality.",
      rating: 5,
      avatarInitials: "AC",
      avatarBg: "linear-gradient(135deg, #10B981, #047857)",
    },
    {
      name: "Gourav Dutta",
      role: "Director",
      company: "Divine Fragrances Pvt. Ltd.",
      service: "Custom Software & API Integration",
      text: "We partnered with Fidelsya Technologies for a custom software solution involving complex API integrations and role-based access management. Their technical knowledge, project management, and responsiveness made the entire development process smooth and efficient. The final product met all our business objectives.",
      rating: 5,
      avatarInitials: "GD",
      avatarBg: "linear-gradient(135deg, #8B5CF6, #6D28D9)",
    },
  ];

  return (
    <section
      id="testimonials"
      className="section-pad"
      style={{
        background:
          "linear-gradient(135deg, #f8faff 0%, #f0f4ff 40%, #fdf6f0 100%)",
      }}
    >
      <div className="container-custom">
        <SectionTitle
          tag="Client Success"
          title="Our Clients "
          highlight="Say About Us"
          center={true}
          titleClass="heading-lg text-slate-900"
          subtitleClass="text-light max-w-2xl mx-auto"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
              className="card-warm p-8 relative flex flex-col justify-between hover:shadow-xl group"
            >
              {/* Quote Icon Background */}
              <div className="absolute top-6 right-8 text-orange-200/40 text-5xl font-serif pointer-events-none group-hover:text-orange-300/40 transition-colors">
                <FaQuoteLeft />
              </div>

              {/* Service Badge */}
              <div className="mb-4 inline-flex">
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{
                    background: "rgba(249,115,22,0.08)",
                    color: "#ea580c",
                    border: "1px solid rgba(249,115,22,0.18)",
                    letterSpacing: "0.03em",
                  }}
                >
                  {test.service}
                </span>
              </div>

              {/* Review Text */}
              <p className="text-gray-600 italic text-base leading-relaxed mb-8 relative z-10">
                "{test.text}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 mt-auto border-t border-orange-100 pt-6">
                {/* Avatar */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-heading font-bold text-sm shadow-md flex-shrink-0"
                  style={{ background: test.avatarBg }}
                >
                  {test.avatarInitials}
                </div>

                <div className="min-w-0">
                  <h5 className="font-heading font-bold text-gray-800 text-sm truncate">
                    {test.name}
                  </h5>
                  <p className="text-xs text-gray-400 font-semibold mt-0.5 truncate">
                    {test.role} —{" "}
                    <span className="text-orange-500">{test.company}</span>
                  </p>
                </div>

                {/* Stars */}
                <div className="flex items-center gap-0.5 ml-auto flex-shrink-0">
                  {[...Array(test.rating)].map((_, i) => (
                    <FaStar key={i} className="text-amber-400 text-xs" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}