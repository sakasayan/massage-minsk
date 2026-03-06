import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import massageImg from "@/assets/massage-service.jpg";

interface ServicePopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  service: {
    title: string;
    description: string;
    duration: string;
    price: string;
  } | null;
}

const ServicePopup = ({ open, onOpenChange, service }: ServicePopupProps) => {
  if (!service) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg border-border bg-background p-0 sm:max-w-xl">
        <div className="overflow-hidden">
          <img src={massageImg} alt={service.title} className="h-56 w-full object-cover" />
        </div>
        <div className="p-8">
          <DialogHeader>
            <DialogTitle className="font-display text-3xl font-light text-foreground">
              {service.title}
            </DialogTitle>
          </DialogHeader>
          <p className="mt-4 font-body text-sm font-light leading-relaxed text-muted-foreground">
            {service.description}
          </p>
          <div className="mt-6 flex items-center justify-between border-t border-border pt-6">
            <div>
              <p className="font-body text-xs uppercase tracking-wider text-muted-foreground">Длительность</p>
              <p className="mt-1 font-display text-xl text-foreground">{service.duration}</p>
            </div>
            <div className="text-right">
              <p className="font-body text-xs uppercase tracking-wider text-muted-foreground">Стоимость</p>
              <p className="mt-1 font-display text-xl font-semibold text-accent">{service.price}</p>
            </div>
          </div>
          <button
            onClick={() => window.open("https://wa.me/79991234567", "_blank")}
            className="mt-8 w-full bg-accent px-8 py-4 font-body text-xs uppercase tracking-[0.2em] text-accent-foreground transition-all hover:opacity-90"
          >
            Записаться на сеанс
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ServicePopup;
