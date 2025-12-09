import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface FloatingShapeProps {
  image: string;
  alt: string;
  initialX?: number;
  initialY?: number;
  rotationSpeed?: number;
}

const FloatingShape = ({ 
  image, 
  alt, 
  initialX = 0, 
  initialY = 0,
  rotationSpeed = 1 
}: FloatingShapeProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, rotationSpeed * 360]);

  return (
    <motion.div
      ref={ref}
      style={{ y, rotate }}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="absolute"
    >
      <motion.img
        src={image}
        alt={alt}
        className="w-32 h-32 md:w-48 md:h-48 object-contain drop-shadow-[0_0_20px_hsl(var(--glow-cyan))] animate-float"
        whileHover={{ scale: 1.1, rotate: 15 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

export default FloatingShape;
