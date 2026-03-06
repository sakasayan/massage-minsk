import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import before1 from "@/assets/before-1.jpg";
import after1 from "@/assets/after-1.jpg";
import before2 from "@/assets/before-2.jpg";
import after2 from "@/assets/after-2.jpg";

const galleryItems = [
  { before: before1, after: after1, title: "Снятие головной боли и напряжения", desc: "Курс из 5 сеансов классического массажа воротниковой зоны" },
  { before: before2, after: after2, title: "Коррекция осанки", desc: "Курс из 10 сеансов лечебного массажа спины" },
];

interface GalleryPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const GalleryPopup = ({ open, onOpenChange }: GalleryPopupProps) => {
  const [current, setCurrent] = useState(0);
  const item = galleryItems[current];

  const prev = () => setCurrent((c) => (c === 0 ? galleryItems.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === galleryItems.length - 1 ? 0 : c + 1));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl border-border bg-background p-0 sm:max-w-3xl">
        <div className="p-8">
          <DialogHeader>
            <DialogTitle className="font-display text-3xl font-light text-foreground">
              Результаты до / после
            </DialogTitle>
          </DialogHeader>

          <div className="relative mt-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <img src={item.before} alt="До" className="h-72 w-full object-cover" />
                <span className="absolute bottom-3 left-3 bg-foreground/70 px-3 py-1 font-body text-[10px] uppercase tracking-widest text-primary-foreground">
                  До
                </span>
              </div>
              <div className="relative">
                <img src={item.after} alt="После" className="h-72 w-full object-cover" />
                <span className="absolute bottom-3 left-3 bg-accent/90 px-3 py-1 font-body text-[10px] uppercase tracking-widest text-accent-foreground">
                  После
                </span>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-display text-xl text-foreground">{item.title}</h3>
              <p className="mt-2 font-body text-sm font-light text-muted-foreground">{item.desc}</p>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={prev}
                className="flex items-center gap-2 font-body text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
              >
                <ChevronLeft className="h-4 w-4" /> Назад
              </button>
              <span className="font-body text-xs text-muted-foreground">
                {current + 1} / {galleryItems.length}
              </span>
              <button
                onClick={next}
                className="flex items-center gap-2 font-body text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
              >
                Далее <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GalleryPopup;
