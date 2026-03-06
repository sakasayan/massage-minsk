import { motion } from "framer-motion";

const ContactSection = () => {
  return (
    <section className="bg-foreground px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-4xl font-light text-primary-foreground md:text-5xl">
           Контакты
          </h2>
          <p className="mx-auto mt-6 max-w-md font-body text-sm font-light leading-relaxed text-primary-foreground/60">
            Свяжитесь со мной для записи на сеанс или консультацию.
          </p>
          <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-12">
            <div>
              <p className="font-body text-xs uppercase tracking-wider text-primary-foreground/40">Телефон</p>
              <a href="tel:+375291234567" className="mt-1 block font-display text-2xl text-primary-foreground hover:text-accent">
                +375 (29) 123-45-67
              </a>
            </div>
            <div>
              <p className="font-body text-xs uppercase tracking-wider text-primary-foreground/40">Адрес</p>
              <p className="mt-1 font-display text-2xl text-primary-foreground">
                ул. Фабрициуса, 8Б
              </p>
            </div>
          </div>
          <div className="mt-10">
            <a
              href="https://wa.me/79991234567"
              className="inline-block border border-primary-foreground/30 px-10 py-4 font-body text-xs uppercase tracking-[0.25em] text-primary-foreground transition-all hover:bg-primary-foreground/10"
            >
              Написать в WhatsApp
            </a>
          </div>
          <p className="mt-16 font-body text-xs text-primary-foreground/30">
            © 2026 Harmony & Balance. Все права защищены.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
