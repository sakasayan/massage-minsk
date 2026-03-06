import { motion } from "framer-motion";
import aboutImage from "@/assets/about-spa.jpg";

const AboutSection = () => {
  return (
    <section className="bg-card px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img src={aboutImage} alt="Интерьер студии" className="h-[500px] w-full object-cover" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          
          <h2 className="font-display text-4xl font-light text-foreground md:text-5xl">
            Искусство<br />
            <span className="italic">прикосновения</span>
          </h2>
          <p className="mt-6 font-body text-sm font-light leading-relaxed text-muted-foreground">
            Более 10 лет мы помогаем нашим клиентам обрести гармонию тела и духа. 
            Каждый сеанс — это индивидуально подобранная программа, учитывающая 
            особенности вашего организма.
          </p>
          <p className="mt-4 font-body text-sm font-light leading-relaxed text-muted-foreground">
            Я постоянно прохожу обучение в лучших школах массажа мира и регулярно 
            совершенствую свои навыки.
          </p>
          <div className="mt-10 flex gap-12">
            {[
              { num: "10+", label: "лет опыта" },
              { num: "500+", label: "клиентов из Минска" },
              { num: "100+", label: "из других городов" },
            ].map((stat) => (
              <div key={stat.label}>
                <span className="font-display text-3xl font-semibold text-accent">{stat.num}</span>
                <p className="mt-1 font-body text-xs uppercase tracking-wider text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
