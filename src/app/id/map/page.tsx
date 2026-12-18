import { MapView, mapMetadata } from "@/views/Map";

export const metadata = mapMetadata("id");

export default function Page() {
  return <MapView lang="id" />;
}
