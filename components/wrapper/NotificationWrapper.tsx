import type { ReactNode } from "react";
import useNotifications from "@/services/useNotifications";

export default function NotificationWrapper({ children }: { children: ReactNode }) {
  useNotifications();

  return <>{children}</>;
}
