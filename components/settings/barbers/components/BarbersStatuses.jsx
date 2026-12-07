import { ChoiceSheet } from "@/components/admin";
import { useLocalization } from "@/contexts/LocalizationContext";
import { apiName } from "@/lib/languages";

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
      getLabel={(item) => (apiName(item.name, localization.code))}
      onSelect={handleStatusSelect}
      okText={localization.BUTTONS.ok}
    />
  );
}

export default BarbersStatuses;
