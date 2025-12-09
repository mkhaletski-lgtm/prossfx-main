import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Brain, Target, Award, DollarSign } from "lucide-react";

const advantages = [
  {
    icon: CheckCircle2,
    title: "Проверенная стратегия",
    description: "Мы работаем только по проверенной торговой системе. Наши сигналы основаны на фундаментальном и техническом анализе.",
  },
  {
    icon: TrendingUp,
    title: "Торговля без многолетнего обучения",
    description: "Наш подход позволяет начать зарабатывать на Форекс без необходимости тратить годы на изучение тонкостей анализа.",
  },
  {
    icon: Brain,
    title: "Без эмоций",
    description: "Наш советник автоматически открывает и сопровождает сделки, исключая влияние психологии.",
  },
  {
    icon: Target,
    title: "Узкая специализация",
    description: "Мы сфокусировались на EUR/USD — самой ликвидной и предсказуемой паре.",
  },
  {
    icon: Award,
    title: "Высокий процент успешных сделок",
    description: "92,86% успешных сделок — результат нашего опыта и профессионализма.",
  },
  {
    icon: DollarSign,
    title: "Оптимальный депозит",
    description: "Рекомендуемый депозит от 200 USD для стабильного наращивания капитала.",
  },
];

const Advantages = () => {
  return (
    <section id="why" className="relative py-10 md:py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center bg-gradient-to-r from-[hsl(var(--glow-cyan))] to-[hsl(var(--glow-teal))] bg-clip-text text-transparent">
            Преимущества PROSSFX
          </h2>
          <p className="text-xl text-muted-foreground text-center mb-16">
            Почему с нами выгодно?
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="backdrop-blur-sm bg-[hsl(var(--card))]/60 p-6 rounded-2xl border border-[hsl(var(--glass-border))] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[hsl(var(--glow-cyan))] to-[hsl(var(--glow-teal))] flex items-center justify-center mb-4 shadow-[0_0_20px_hsl(var(--glow-cyan))]">
                  <advantage.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{advantage.title}</h3>
                <p className="text-muted-foreground">{advantage.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Advantages;
