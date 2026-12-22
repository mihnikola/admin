import { Dialog, Icon } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";

/** Blocking "no internet" dialog (closes by itself when the connection returns). */
export default function NoInternetModal({ visible }: { visible: boolean }) {
  const { localization } = useLocalization();
  return (
    <Dialog
      visible={visible}
      icon={<Icon name="wifiOff" size={40} color="ink" />}
      title={localization.INTERNET.title}
      text={localization.INTERNET.error}
    />
  );
}
