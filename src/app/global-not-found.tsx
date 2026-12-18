import { Shell } from "@/views/Shell";
import { NotFoundView } from "@/views/NotFound";

// Unmatched URLs (there are two root layouts, one per language). English is the default.
export default function GlobalNotFound() {
  return (
    <Shell lang="en">
      <NotFoundView lang="en" />
    </Shell>
  );
}
