import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, TrendingUp, Shield, Clock } from "lucide-react";
import FloatingShape from "./FloatingShape";
import feature3 from "@/assets/feature-3.jpg";
import expertAdvisorRobot from "@/assets/expert_advisor_robot.png";
import rezultatSovetnika from "@/assets/rezultat_sovetnika_prossfx_2x.jpg";
import EmailDialog from "@/components/EmailDialog";

const Advisor = () => {
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const benefits = [
    {
      icon: CheckCircle2,
      text: "Полностью автоматическая торговля — робот открывает и сопровождает сделки сам.",
    },
    {
      icon: Shield,
      text: "Без эмоциональных ошибок — советник строго следует алгоритму.",
    },
    {
      icon: TrendingUp,
      text: "Тестированная стратегия — на данных с 2006 года и в реальных рыночных условиях.",
    },
    {
      icon: CheckCircle2,
      text: "Высокая точность сигналов — до 90% прибыльных сделок.",
    },
    {
      icon: Shield,
      text: "Минимальные риски — контролируемая просадка и умное управление капиталом.",
    },
  ];

  return (
    <section id="advisor" className="relative py-10 md:py-16 overflow-hidden">
      <FloatingShape 
        image={feature3} 
        alt="3D shape" 
        initialX={window.innerWidth / 2} 
        initialY={100} 
        rotationSpeed={0.7} 
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-center bg-gradient-to-r from-[hsl(var(--glow-cyan))] to-[hsl(var(--glow-teal))] bg-clip-text text-transparent">
            Советник (Эксперт) PROSSFX
          </h2>
          <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
            Автоматизация торговли на Форекс
          </p>

          <div className="max-w-5xl mx-auto space-y-12">
            {/* Main Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="backdrop-blur-sm bg-[hsl(var(--card))]/60 p-8 md:p-12 rounded-3xl border border-[hsl(var(--glass-border))] shadow-[var(--shadow-card)]"
            >
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                  <p className="text-lg text-muted-foreground mb-6">
                    Современный трейдинг меняется. Если раньше трейдеру приходилось сидеть у монитора часами, анализировать графики и новости, то сегодня значительную часть работы можно автоматизировать. Именно поэтому многие выбирают торговых роботов — советников.
                  </p>
                  <p className="text-lg text-muted-foreground">
                    В PROSSFX — Сообществе прибыльных успешных трейдеров Форекс — мы разработали собственного советника, который позволяет нашим подписчикам торговать без погружения в технический и фундаментальный анализ.
                  </p>
                </div>
                <div className="flex-shrink-0 w-full md:w-auto">
                  <img 
                    src={expertAdvisorRobot} 
                    alt="Робот-советник для автоматической торговли на Форекс" 
                    className="w-full md:w-80 h-auto rounded-2xl shadow-[var(--shadow-glow)]"
                  />
                </div>
              </div>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="backdrop-blur-sm bg-[hsl(var(--card))]/60 p-8 md:p-12 rounded-3xl border border-[hsl(var(--glass-border))] shadow-[var(--shadow-card)]"
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-8 text-foreground">
                Почему трейдеры выбирают советник PROSSFX
              </h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-[hsl(var(--muted))]/30 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--glow-cyan))] to-[hsl(var(--glow-teal))] flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_hsl(var(--glow-cyan))]">
                      <benefit.icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-muted-foreground pt-1">{benefit.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="backdrop-blur-sm bg-[hsl(var(--card))]/60 p-8 md:p-12 rounded-3xl border border-[hsl(var(--glass-border))] shadow-[var(--shadow-card)]"
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
                Особенности советника PROSSFX:
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--glow-cyan))] mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">работает только с валютной парой EUR/USD — это наша специализация;</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--glow-cyan))] mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">использует усреднение по лучшей цене вместо жёстких стоп-лоссов;</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--glow-cyan))] mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">учитывает фундаментальные факторы и волатильность пары;</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--glow-cyan))] mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">полностью повторяет подход, который мы используем в ручной торговле.</span>
                </li>
              </ul>
            </motion.div>

            {/* Results */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="backdrop-blur-sm bg-gradient-to-br from-[hsl(var(--glow-cyan))]/10 to-[hsl(var(--glow-teal))]/10 p-8 md:p-12 rounded-3xl border border-[hsl(var(--glow-cyan))]/30 shadow-[var(--shadow-glow)]"
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-foreground text-center">
                РЕЗУЛЬТАТ ТОРГОВЛИ СОВЕТНИКА (ЭКСПЕРТА) PROSSFX В 2025 ГОДУ
              </h3>
              <p className="text-xl text-center text-[hsl(var(--glow-cyan))] font-semibold mb-8">
                Совокупная чистая прибыль составила 218.58 USD при начальном депозите 200 USD — это рост капитала более чем на 109% без участия трейдера!
              </p>
              <div className="mb-8">
                <img 
                  src={rezultatSovetnika} 
                  alt="Результаты торговли советника PROSSFX в 2025 году" 
                  className="w-full h-auto rounded-2xl shadow-[var(--shadow-glow)] border border-[hsl(var(--glow-cyan))]/20"
                />
              </div>
              <p className="text-center text-muted-foreground mb-8">
                Хотите, чтобы ваш капитал работал 24/5, даже пока вы спите? Советник PROSSFX — это ваш личный трейдер, который торгует по проверенной стратегии и приносит прибыль без эмоций и ошибок.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  className="bg-[hsl(var(--telegram))] hover:bg-[hsl(var(--telegram))]/80 text-white px-8 py-6 text-lg rounded-xl shadow-[0_0_20px_hsl(var(--telegram))] hover:shadow-[0_0_30px_hsl(var(--telegram))] transition-all duration-300"
                >
                  <a href="https://t.me/PROSSFX_EA_bot" target="_blank" rel="noopener noreferrer">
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
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <EmailDialog open={isEmailDialogOpen} onOpenChange={setIsEmailDialogOpen} />
    </section>
  );
};

export default Advisor;
