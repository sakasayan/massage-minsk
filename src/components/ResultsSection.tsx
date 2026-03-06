import { motion } from "framer-motion";
import before1 from "@/assets/before-1.jpg";
import after1 from "@/assets/after-1.jpg";
import before2 from "@/assets/before-2.jpg";
import after2 from "@/assets/after-2.jpg";

const results = [
  { before: before1, after: after1, title: "Снятие головной боли и напряжения" },
  { before: before2, after: after2, title: "Коррекция осанки" },
];

const ResultsSection = ({ onOpenGallery }: { onOpenGallery: () => void }) => {
  return (
    <section className="bg-background px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 font-body text-xs uppercase tracking-[0.3em] text-muted-foreground">Результаты</p>
          <h2 className="font-display text-4xl font-light text-foreground md:text-5xl">До / После</h2>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-2">
          {results.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="cursor-pointer"
              onClick={onOpenGallery}
            >
              <div className="grid grid-cols-2 gap-3">
                <div className="relative overflow-hidden">
                  <img src={r.before} alt="До" className="h-64 w-full object-cover transition-transform hover:scale-105" />
                  <span className="absolute bottom-3 left-3 bg-foreground/70 px-3 py-1 font-body text-[10px] uppercase tracking-widest text-primary-foreground">
                    До
                  </span>
                </div>
                <div className="relative overflow-hidden">
                  <img src={r.after} alt="После" className="h-64 w-full object-cover transition-transform hover:scale-105" />
                  <span className="absolute bottom-3 left-3 bg-accent/90 px-3 py-1 font-body text-[10px] uppercase tracking-widest text-accent-foreground">
                    После
                  </span>
                </div>
              </div>
              <p className="mt-4 text-center font-display text-lg text-foreground">{r.title}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={onOpenGallery}
            className="border border-accent bg-transparent px-8 py-3 font-body text-xs uppercase tracking-[0.2em] text-accent transition-all hover:bg-accent hover:text-accent-foreground"
          >
            Смотреть все результаты
          </button>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
