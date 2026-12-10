import Button from "@/components/ui/Button";
import MotionSystem from "@/components/site/MotionSystem";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center pt-[var(--header-h)]">
      <p className="eyebrow mb-6 text-terracota-deep">Página no encontrada</p>
      <h1 className="max-w-[18ch] font-serif text-title text-tinta">
        A veces el camino <span className="italic text-terracota-deep">se desvía</span>.
      </h1>
      <p className="mt-6 max-w-[44ch] text-lead text-tierra">La página que buscás no existe o cambió de lugar.</p>
      <div className="mt-10">
        <Button href="/" variant="dark" icon="right">
          Volver al inicio
        </Button>
      </div>
      <MotionSystem />
    </section>
  );
}
