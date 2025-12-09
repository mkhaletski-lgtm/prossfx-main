import { motion } from "framer-motion";
import prossfxLogo from "@/assets/prossfx-logo-original.png";

const Footer = () => {
  return (
    <footer id="contacts" className="relative py-16 border-t border-[hsl(var(--glass-border))]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Left Column - Logo and Description */}
            <div className="space-y-4">
              <div className="mb-4">
                <img 
                  src={prossfxLogo} 
                  alt="PROSSFX Logo" 
                  className="h-12 w-auto object-contain"
                />
              </div>
              <p className="text-muted-foreground">
                Сообщество прибыльных успешных трейдеров Форекс
              </p>
            </div>

            {/* Middle Column - Links */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Ссылки</h4>
              <ul className="space-y-3">
                <li>
                  <a 
                    href="#about" 
                    className="text-muted-foreground hover:text-[hsl(var(--glow-cyan))] transition-colors"
                  >
                    О нас
                  </a>
                </li>
                <li>
                  <a 
                    href="#services" 
                    className="text-muted-foreground hover:text-[hsl(var(--glow-cyan))] transition-colors"
                  >
                    Услуги
                  </a>
                </li>
                <li>
                  <a 
                    href="#faq" 
                    className="text-muted-foreground hover:text-[hsl(var(--glow-cyan))] transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Right Column - Contacts */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Контакты</h4>
              <ul className="space-y-3">
                <li>
                  <a 
                    href="https://t.me/PROSSFX" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-[hsl(var(--glow-cyan))] transition-colors"
                  >
                    Telegram канал
                  </a>
                </li>
                <li>
                  <a 
                    href="https://t.me/PROSSFX_EA_bot" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-[hsl(var(--glow-cyan))] transition-colors"
                  >
                    Telegram бот
                  </a>
                </li>
                <li>
                  <a 
                    href="mailto:prossfx@gmail.com"
                    className="text-muted-foreground hover:text-[hsl(var(--glow-cyan))] transition-colors"
                  >
                    prossfx@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="pt-8 border-t border-[hsl(var(--glass-border))] space-y-2 text-center">
            <p className="text-muted-foreground text-sm">
              © 2025 PROSSFX. Все права защищены.
            </p>
            <p className="text-muted-foreground text-xs">
              Дисклеймер: Торговля на Форекс сопряжена с высокими рисками и может привести к потере капитала. Прошлые результаты не гарантируют будущих доходов. Всегда оценивайте свои риски.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
