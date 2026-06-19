import { motion } from "framer-motion";

interface SectionTitleProps {
  tag: string;
  title: string;
  highlight: string;
  subtitle: string;
  center?: boolean;
}

export default function SectionTitle({
  tag,
  title,
  highlight,
  subtitle,
  center = false,
}: SectionTitleProps) {
  const titleParts = title.split(highlight);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`${center ? "text-center" : ""}`}
    >
      {/* Tag */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 rounded-full mb-4">
        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
        <span className="text-sm font-medium text-blue-600">{tag}</span>
      </div>

      {/* Title with Highlight */}
      <h2
        className={`text-4xl md:text-5xl font-bold my-4 ${
          center ? "mx-auto" : ""
        }`}
      >
        {titleParts[0]}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
          {highlight}
        </span>
        {titleParts[1]}
      </h2>

      {/* Subtitle */}
      <p
        className={`text-gray-600 text-lg max-w-2xl ${
          center ? "mx-auto" : ""
        }`}
      >
        {subtitle}
      </p>
    </motion.div>
  );
}
