import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "Какой у вас опыт в торговле на Форекс?",
    answer: "PROSSFX - команда профессиональных трейдеров с опытом торговли на реальных счетах, доверительном управлении с 2006 года. Успешно прошли кризисы 2008 и 2010 годов.",
  },
  {
    question: "Почему я должен вам доверять?",
    answer: "Следите за нашими сигналами и получаемой прибылью. 92,86% успешных сделок. Решение об открытии сделок принимаете лично вы.",
  },
  {
    question: "Даёте ли вы гарантии, что я заработаю на ваших сигналах?",
    answer: "Мы не можем давать гарантии, так как не контролируем ваши действия. Наши сигналы — это помощь. Тщательно продумывайте свои действия.",
  },
  {
    question: "В какой период времени вы публикуете торговые сигналы?",
    answer: "С 09:00 до 22:00 МСК в рабочие дни рынка Форекс.",
  },
  {
    question: "Сколько торговых сигналов будет публиковаться в месяц?",
    answer: "В среднем 2-5 сигналов в месяц, зависит от волатильности рынка.",
  },
  {
    question: "Сколько времени мне придётся уделять в день при торговле по вашим сигналам?",
    answer: "От 3 до 5 минут в месяц для открытия сделок.",
  },
  {
    question: "Обучаете ли вы техническому или фундаментальному анализу?",
    answer: "Нет. Весь анализ делаем мы. Вам необходимо изучить риск-менеджмент и порядок выставления Stoploss.",
  },
  {
    question: "Сколько я заработаю на одной сделке по вашим сигналам?",
    answer: "Прибыль от 20 до 300 пунктов, или от 2% до 30% депозита с одной сделки, зависит от объема и риск-менеджмента.",
  },
  {
    question: "С каким минимальным депозитом можно торговать по вашей торговой системе?",
    answer: "Рекомендуемый депозит от 200 USD.",
  },
  {
    question: "По какой валютной паре вы даёте торговые сигналы?",
    answer: "Только EUR/USD.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="relative py-10 md:py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-center bg-gradient-to-r from-[hsl(var(--glow-cyan))] to-[hsl(var(--glow-teal))] bg-clip-text text-transparent">
            Готовые торговые сигналы PROSSFX
          </h2>
          <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
            Бесплатные торговые сигналы публикуются в телеграм канале в рабочее время (09:00–22:00 МСК) по паре EUR/USD. Не нужно учиться теханализу или следить за новостями — достаточно открыть сделку по сигналу
          </p>

          <div className="backdrop-blur-sm bg-[hsl(var(--card))]/60 p-8 rounded-3xl border border-[hsl(var(--glass-border))] shadow-[var(--shadow-card)]">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="border border-[hsl(var(--glass-border))] rounded-xl px-6 backdrop-blur-sm bg-[hsl(var(--muted))]/30"
                >
                  <AccordionTrigger className="text-left text-foreground hover:text-[hsl(var(--glow-cyan))] transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* CTA Button for Telegram Signals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex justify-center mt-12"
          >
            <Button
              asChild
              className="bg-[hsl(var(--telegram))] hover:bg-[hsl(var(--telegram))]/80 text-white px-8 py-6 text-lg rounded-xl shadow-[0_0_20px_hsl(var(--telegram))] hover:shadow-[0_0_30px_hsl(var(--telegram))] transition-all duration-300"
            >
              <a href="https://t.me/PROSSFX" target="_blank" rel="noopener noreferrer">
                ПОДПИСАТЬСЯ НА БЕСПЛАТНЫЕ СИГНАЛЫ В ТЕЛЕГРАМ
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
