import { InfoRow } from "@/components/admin";

/** Category pick row in the service form (`ds-fr`, opens the category list). */
export default function CategoryComponent({ selected, modalHandler, label }) {
  return <InfoRow icon="menu" label={label} value={selected || ""} placeholder="—" onPress={modalHandler} />;
}
