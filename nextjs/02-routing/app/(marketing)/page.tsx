import Button from "../_components/ui/button";

export default function MarketingPage() {
  return (
    <div className="flex flex-col max-w-200 px-10 py-20">
      <div className="mb-4 text-indigo-400 font-semibold uppercase">
        Travel photo journal
      </div>

      <div className="mb-4 text-7xl font-semibold">
        Every trip, beautifully organized.
      </div>

      <div className="mb-8 text-xl text-neutral-400">
        Atlas keeps your travel photos in one place, sorted by trip and place.
      </div>

      <div className="flex gap-4">
        <Button>Browse the gallery</Button>
        <Button variant="secondary">Read the docs</Button>
      </div>
    </div>
  );
}
