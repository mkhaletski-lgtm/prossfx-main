import { motion } from "framer-motion";
import FloatingShape from "./FloatingShape";
import feature1 from "@/assets/feature-1.jpg";
import feature2 from "@/assets/feature-2.jpg";
import feature3 from "@/assets/feature-3.jpg";

const About = () => {
  return (
    <section id="about" className="relative py-10 md:py-16 overflow-hidden">
      {/* Floating shapes */}
      <FloatingShape image={feature1} alt="3D shape" initialX={-100} initialY={200} rotationSpeed={0.5} />
      <FloatingShape image={feature2} alt="3D shape" initialX={window.innerWidth - 100} initialY={400} rotationSpeed={-0.3} />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-center bg-gradient-to-r from-[hsl(var(--glow-cyan))] to-[hsl(var(--glow-teal))] bg-clip-text text-transparent">
            PROSSFX: Опыт, которому доверяют с 2006 года
          </h2>
          
          <div className="space-y-6 text-lg text-muted-foreground backdrop-blur-sm bg-[hsl(var(--card))]/60 p-8 md:p-12 rounded-3xl border border-[hsl(var(--glass-border))] shadow-[var(--shadow-card)]">
            <p>
              Мы - команда профессиональных трейдеров на рынке Форекс с опытом торговли на реальных счетах и доверительном управлении с 2006 года. Наша миссия — помочь трейдерам успешно зарабатывать на рынке Форекс, используя наши знания и опыт.
            </p>
            
            <blockquote className="text-2xl font-semibold text-[hsl(var(--glow-cyan))] border-l-4 border-[hsl(var(--glow-cyan))] pl-6 italic">
              "Пришло время принести пользу большому количеству трейдеров."
            </blockquote>
            
            <p>
              По статистике 95% начинающих трейдеров теряют свои деньги. Мы также проходили через такие ситуации. Основная причина — отсутствие опыта, навыков, психологической устойчивости и понимания рынка Форекс. Именно поэтому мы создали PROSSFX.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
