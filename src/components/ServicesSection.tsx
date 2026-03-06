import { motion } from "framer-motion";

const services = [
  {
    title: "Классический массаж",
    description: "Снятие мышечного напряжения и улучшение кровообращения",
    duration: "60 мин",
    price: "3 500 ₽",
  },
  {
    title: "Спортивный массаж",
    description: "Восстановление после физических нагрузок и травм",
    duration: "90 мин",
    price: "5 000 ₽",
  },
  {
    title: "Лимфодренажный массаж",
    description: "Выведение токсинов и уменьшение отёчности",
    duration: "60 мин",
    price: "4 000 ₽",
  },
  {
    title: "Массаж горячими камнями",
    description: "Глубокое расслабление с использованием вулканических камней",
    duration: "75 мин",
    price: "4 500 ₽",
  },
  {
    title: "Антицеллюлитный массаж",
    description: "Моделирование фигуры и улучшение тонуса кожи",
    duration: "60 мин",
    price: "4 200 ₽",
  },
  {
    title: "Релакс-массаж",
    description: "Полное расслабление с ароматерапией",
    duration: "90 мин",
    price: "4 800 ₽",
  },
];

const ServicesSection = ({ onServiceClick }: { onServiceClick: (service: typeof services[0]) => void }) => {
  return (
    <section id="services" className="bg-background px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          
          <h2 className="font-display text-4xl font-light text-foreground md:text-5xl">УСЛУГИ</h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onClick={() => onServiceClick(service)}
              className="group cursor-pointer border border-border bg-card p-8 transition-all hover:border-accent hover:shadow-lg"
            >
              <h3 className="font-display text-2xl font-medium text-foreground group-hover:text-accent">
                {service.title}
              </h3>
              <p className="mt-3 font-body text-sm font-light leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <span className="font-body text-xs uppercase tracking-wider text-muted-foreground">
                  {service.duration}
                </span>
                <span className="font-display text-xl font-semibold text-foreground">{service.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
