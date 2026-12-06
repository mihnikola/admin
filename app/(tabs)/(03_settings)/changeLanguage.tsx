import { SubHeader } from "@/components/admin";
import { ListGroup, ListRow, Radio, Screen } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";

type Language = { code: "en" | "sr"; label: string };

const LABELS = {
  sr: { en: "Engleski", sr: "Srpski" },
  en: { en: "English", sr: "Serbian" },
};

/** Jezik: radio list of the app languages. */
const ChangeLanguage = () => {
  const { changeLocalization, localization } = useLocalization();
  const labels = LABELS[localization.code as keyof typeof LABELS] ?? LABELS.en;
  const languages: Language[] = [
    { code: "sr", label: labels.sr },
    { code: "en", label: labels.en },
  ];

  return (
    <Screen>
      <SubHeader title={localization.SETTINGS.changeLanguage.capture} />
      <ListGroup>
        {languages.map((item) => (
          <ListRow
            key={item.code}
            label={item.label}
            onPress={() => changeLocalization(item)}
            right={<Radio selected={localization.code === item.code} />}
          />
        ))}
      </ListGroup>
    </Screen>
  );
};

export default ChangeLanguage;
