import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Bell, Bot } from "lucide-react";

const Services = () => {
  return (
    <section id="services" className="relative py-10 md:py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-[hsl(var(--glow-cyan))] to-[hsl(var(--glow-teal))] bg-clip-text text-transparent">
            Как PROSSFX помогает вам зарабатывать?
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Trading Signals */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="backdrop-blur-sm bg-[hsl(var(--card))]/60 p-8 rounded-3xl border border-[hsl(var(--glass-border))] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[hsl(var(--telegram))] to-[hsl(var(--glow-cyan))] flex items-center justify-center shadow-[0_0_20px_hsl(var(--telegram))]">
                  <Bell className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Готовые торговые сигналы PROSSFX
                </h3>
              </div>

              <p className="text-muted-foreground mb-6">
                Публикуются в рабочее время (09:00–22:00 МСК) по паре EUR/USD. Не нужно учиться теханализу или следить за новостями — достаточно открыть сделку по сигналу.
              </p>

              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--glow-cyan))] mt-2"></div>
                  <span className="text-muted-foreground">Бесплатный Telegram-канал (с задержкой)</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--glow-cyan))] mt-2"></div>
                  <span className="text-muted-foreground">Платный канал (мгновенно)</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--glow-cyan))] mt-2"></div>
                  <span className="text-muted-foreground">2-5 сигналов в месяц</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--glow-cyan))] mt-2"></div>
                  <span className="text-muted-foreground">Прибыль от 20 до 300 пунктов</span>
                </li>
              </ul>

              <Button
                asChild
                className="w-full bg-primary hover:bg-primary/80 text-primary-foreground py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <a href="#faq">
                  Узнать подробнее
                </a>
              </Button>
            </motion.div>

            {/* Trading Advisor */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="backdrop-blur-sm bg-[hsl(var(--card))]/60 p-8 rounded-3xl border border-[hsl(var(--glass-border))] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[hsl(var(--glow-cyan))] to-[hsl(var(--glow-teal))] flex items-center justify-center shadow-[0_0_20px_hsl(var(--glow-cyan))]">
                  <Bot className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Советник (Эксперт) PROSSFX
                </h3>
              </div>

              <p className="text-muted-foreground mb-6">
                Торговый робот для MetaTrader, который открывает и сопровождает сделки автоматически. Работает 24/5, без эмоций, по стратегии сообщества.
              </p>

              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--glow-cyan))] mt-2"></div>
                  <span className="text-muted-foreground">Экономия времени</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--glow-cyan))] mt-2"></div>
                  <span className="text-muted-foreground">Минимум знаний</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--glow-cyan))] mt-2"></div>
                  <span className="text-muted-foreground">Реальные результаты</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--glow-cyan))] mt-2"></div>
                  <span className="text-muted-foreground">Работает круглосуточно</span>
                </li>
              </ul>

              <Button
                asChild
                className="w-full bg-primary hover:bg-primary/80 text-primary-foreground py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <a href="#advisor">
                  Узнать подробнее
                </a>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
