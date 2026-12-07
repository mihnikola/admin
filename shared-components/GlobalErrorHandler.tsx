import { useAuth } from "@/contexts/AuthContext";
import { useGlobalError } from "@/contexts/GlobalErrorContext";
import { useState } from "react";
import { Icon, Loader, MessageDialog } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";

const GlobalErrorHandler = () => {
  const { error, hideError } = useGlobalError();
  const { logoutHandler, logoutUnAuthorizedUser } = useAuth();
  const { localization } = useLocalization();
  const [loading, setLoading] = useState<"logout" | null>(null);

  const logoutConfirm = async () => {
    setLoading("logout");

    setTimeout(async () => {
      try {
        // 2. Čekamo da se završi kompletan API poziv i brisanje storage-a
        // await logoutUnAuthorizedUser();
        // setTimeout(() => {
        await logoutHandler();
        // }, 100);

      } catch {
      } finally {
        // 3. TEK OVDE gasimo loader (unutar finally bloka, što garantuje
        // da će se izvršiti čak i ako server baci grešku)
        setLoading(null);

        // setTimeout(() => {
        //   logoutHandler();
        // }, 100);
      }
    }, 1000);
    hideError();
  };

  if (!error) return null;

  if (loading === "logout") {
    return <Loader variant="overlay" visible />;
  }

  return (
    <MessageDialog
      isOpen={!!error}
      title={error?.title}
      buttonText={localization.BUTTONS.ok}
      icon={<Icon name="close" size={48} color="danger" />}
      onConfirm={logoutConfirm}
    />
  );
};

export default GlobalErrorHandler;
