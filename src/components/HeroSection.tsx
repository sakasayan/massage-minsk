import { motion } from "framer-motion";
import heroImage from "@/assets/hero-spa.jpg";

const HeroSection = ({ onBookClick }: { onBookClick: () => void }) => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Спа-салон интерьер" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-foreground/50" />
      </div>
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 font-body text-sm uppercase tracking-[0.3em] text-primary-foreground/80"
        >
          Кабинет массажа
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-5xl font-light leading-tight text-primary-foreground md:text-7xl lg:text-8xl"
        >
          Анастасия
          <span className="block italic">Бондарь</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-6 max-w-md font-body text-sm font-light leading-relaxed text-primary-foreground/70"
        >
          КИНЕЗИОЛОГ | ОСТЕОПАТ | МИНСК
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          onClick={onBookClick}
          className="mt-10 border border-primary-foreground/40 bg-transparent px-10 py-4 font-body text-xs uppercase tracking-[0.25em] text-primary-foreground transition-all hover:bg-primary-foreground/10"
        >
          Записаться
        </motion.button>
      </div>
    </section>
  );
};

export default HeroSection;
