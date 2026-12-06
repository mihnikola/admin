import { InfoRow } from "@/components/admin";

/** Selected address row (`ds-fr`). */
export default function LocationInput({ label, placeholder, city }) {
  return <InfoRow icon="locationDot" label={label} value={city ? `${placeholder}, ${city}` : placeholder} />;
}
