import { useAuth } from "@/contexts/AuthContext";
import { useGlobalError } from "@/contexts/GlobalErrorContext";
import { useState } from "react";
import { SharedLoader } from "./SharedLoader";
import { SharedMessage } from "./SharedMessage";
import { FontAwesome } from "@expo/vector-icons";
import { ColorsBarber } from "@/constants/Colors";

const GlobalErrorHandler = () => {
  const { error, hideError } = useGlobalError();
  const { logoutHandler, logoutUnAuthorizedUser } = useAuth();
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
    return <SharedLoader isOpen={loading === "logout"} />;
  }

  return (
    <SharedMessage
      isOpen={!!error}
      title={error?.title}
      buttonText="OK"
      icon={
        <FontAwesome
          name={"close"}
          size={64}
          color={ColorsBarber.dark.textColor}
        />
      }
      onConfirm={logoutConfirm}
      onClose={logoutConfirm}
    />
  );
};

export default GlobalErrorHandler;
