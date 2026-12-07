import { ChoiceSheet } from "@/components/admin";
import { useLocalization } from "@/contexts/LocalizationContext";

/** Seniority picker sheet (Admin23). */
function BarbersSeniority({ seniorityData, modalVisible, setModalVisible, handleLocationSelect, selected }) {
  const { localization } = useLocalization();
  return (
    <ChoiceSheet
      visible={modalVisible}
      onClose={() => setModalVisible(false)}
      title={localization.BARBERS.listSeniorities}
      items={seniorityData}
      selectedId={selected?._id}
      getLabel={(item) => item.title}
      onSelect={handleLocationSelect}
      okText={localization.BUTTONS.ok}
    />
  );
}

export default BarbersSeniority;
