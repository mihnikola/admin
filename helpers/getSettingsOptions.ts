import type { IconName } from "@/components/ui";

export type SettingsOption = { id: string; title: string; icon: IconName; route: string };
export type SettingsSection = { id: string; title: string; items: SettingsOption[] };

/** Više (Admin18): settings grouped like the design — Salon · Rezervacije · Aplikacija. */
export const getSettingsOptions = (localization: any): SettingsSection[] => [
  {
    id: "salon",
    title: localization.SETTINGS.SECTIONS.salon,
    items: [
      {
        id: "services",
        title: localization.SETTINGS.SERVICES.title,
        icon: "scissors",
        route: "/(tabs)/(03_settings)/serviceManager",
      },
      { id: "barbers", title: localization.BARBERS.title, icon: "contacts", route: "/(tabs)/(03_settings)/barbers" },
      {
        id: "locations",
        title: localization.SETTINGS.LOCATIONS.title,
        icon: "locationDot",
        route: "/(tabs)/(03_settings)/locationManager",
      },
    ],
  },
  {
    id: "reservations",
    title: localization.SETTINGS.SECTIONS.reservations,
    items: [
      {
        id: "approval",
        title: localization.SETTINGS.NOTIFICATIONSTATUS.title,
        icon: "check",
        route: "/(tabs)/(03_settings)/notificationConfirmation",
      },
      {
        id: "limits",
        title: localization.SETTINGS.LIMIT.title,
        icon: "sliders",
        route: "/(tabs)/(03_settings)/managerReservation",
      },
      {
        id: "absences",
        title: localization.SETTINGS.ABSENTHOURS.title,
        icon: "clock",
        route: "/(tabs)/(03_settings)/absentManager",
      },
    ],
  },
  {
    id: "app",
    title: localization.SETTINGS.SECTIONS.app,
    items: [
      {
        id: "language",
        title: localization.SETTINGS.changeLanguage.capture,
        icon: "translate",
        route: "/(tabs)/(03_settings)/changeLanguage",
      },
    ],
  },
];
