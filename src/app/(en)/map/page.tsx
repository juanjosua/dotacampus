import { MapView, mapMetadata } from "@/views/Map";

export const metadata = mapMetadata("en");

export default function Page() {
  return <MapView lang="en" />;
}
