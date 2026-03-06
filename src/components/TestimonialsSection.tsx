import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Анна К.",
    text: "После курса массажа у меня полностью прошли боли в спине. Мастер чувствует каждую проблемную зону. Рекомендую!",
  },
  {
    name: "Дмитрий В.",
    text: "Хожу на спортивный массаж после тренировок. Восстановление стало намного быстрее, мышцы больше не забиваются.",
  },
  {
    name: "Елена М.",
    text: "Атмосфера невероятная — каждый раз как маленький отпуск. Релакс-массаж с ароматерапией — мой фаворит!",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="bg-card px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 font-body text-xs uppercase tracking-[0.3em] text-muted-foreground">Отзывы</p>
          <h2 className="font-display text-4xl font-light text-foreground md:text-5xl">Наши клиенты</h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border-l-2 border-accent pl-6"
            >
              <p className="font-body text-sm font-light italic leading-relaxed text-muted-foreground">
                «{t.text}»
              </p>
              <footer className="mt-4 font-body text-xs font-medium uppercase tracking-wider text-foreground">
                — {t.name}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
