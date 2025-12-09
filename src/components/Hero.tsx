import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroBackground from "@/assets/hero-bg.jpg";
import statsImage from "@/assets/stats.png";
import EmailDialog from "@/components/EmailDialog";

const Hero = () => {
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const title = "PROSSFX: Ваш путь к успешной торговле на Форекс";
  const words = title.split(" ");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-36">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background"></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[hsl(var(--glow-cyan))] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Animated Title */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
            {words.map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block mr-3 md:mr-4">
                {word.split("").map((char, charIndex) => (
                  <motion.span
                    key={`${wordIndex}-${charIndex}`}
                    className={word === "PROSSFX:" ? "text-[hsl(var(--glow-cyan))]" : "text-foreground"}
                    initial={{ 
                      opacity: 0,
                      x: (charIndex % 2 === 0 ? -1 : 1) * (50 + Math.random() * 100),
                      y: (charIndex % 3 === 0 ? -1 : 1) * (50 + Math.random() * 100),
                      rotate: (Math.random() - 0.5) * 180,
                      scale: 0.3,
                    }}
                    animate={{ 
                      opacity: 1,
                      x: 0,
                      y: 0,
                      rotate: 0,
                      scale: 1,
                    }}
                    transition={{
                      duration: 1.5,
                      delay: (wordIndex * 0.1) + (charIndex * 0.05),
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    style={{
                      display: "inline-block",
                      textShadow: word === "PROSSFX:" ? "0 0 30px hsl(var(--glow-cyan))" : "none",
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          {/* Floating subtitle after assembly */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.8 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto animate-float"
          >
            Profit Success Forex trader community (PROSSFX) - cообщество прибыльных успешных трейдеров с опытом с 2006 года. Мы успешно прошли кризисы 2008 и 2010 годов, сохранив инвестиции
          </motion.p>

          {/* Stats Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3, duration: 0.8 }}
            className="flex justify-center"
          >
            <img 
              src={statsImage} 
              alt="Количество успешных сделок и опыт команды PROSSFX" 
              className="max-w-full h-auto rounded-2xl shadow-[var(--shadow-card)]"
            />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              asChild
              className="bg-[hsl(var(--telegram))] hover:bg-[hsl(var(--telegram))]/80 text-white px-8 py-6 text-lg rounded-xl shadow-[0_0_20px_hsl(var(--telegram))] hover:shadow-[0_0_30px_hsl(var(--telegram))] transition-all duration-300"
            >
              <a href="https://t.me/PROSSFX" target="_blank" rel="noopener noreferrer">
                ПОЛУЧИТЬ СОВЕТНИКА БЕСПЛАТНО В ТЕЛЕГРАМ
              </a>
            </Button>
            <Button
              onClick={() => setIsEmailDialogOpen(true)}
              variant="outline"
              className="px-8 py-6 text-lg rounded-xl border-[hsl(var(--glow-cyan))] text-[hsl(var(--glow-cyan))] hover:bg-[hsl(var(--glow-cyan))]/10 transition-all duration-300"
            >
              ПОЛУЧИТЬ СОВЕТНИКА БЕСПЛАТНО НА E-MAIL
            </Button>
          </motion.div>
        </div>
      </div>

      <EmailDialog open={isEmailDialogOpen} onOpenChange={setIsEmailDialogOpen} />
    </section>
  );
};

export default Hero;
