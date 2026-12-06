import { ChoiceSheet } from "@/components/admin";
import { useLocalization } from "@/contexts/LocalizationContext";

/** Approval-type picker sheet (Admin23). */
function BarbersStatuses({ statuses, modalVisible, setModalVisible, handleStatusSelect, selected }) {
  const { localization } = useLocalization();
  return (
    <ChoiceSheet
      visible={modalVisible}
      onClose={() => setModalVisible(false)}
      title={localization.BARBERS.typeApproval}
      items={statuses}
      selectedId={selected?._id}
      getLabel={(item) => (localization.code === "en" ? item.name.nameEn : item.name.nameLocal)}
      onSelect={handleStatusSelect}
      okText={localization.BUTTONS.ok}
    />
  );
}

export default BarbersStatuses;
