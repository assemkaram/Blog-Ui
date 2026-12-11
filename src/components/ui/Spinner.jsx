import { LoaderCircle } from "lucide-react";

function Spinner({ label = "Loading..." }) {
  // L4 => View
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-2 py-10">
      <LoaderCircle className="size-8 animate-spin text-primary" aria-hidden="true" />
      <span className="text-sm text-muted">{label}</span>
    </div>
  );
}

export default Spinner;
