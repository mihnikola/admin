import { SubHeader } from "@/components/admin";
import { ListGroup, ListRow, Radio, Screen } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { LANGUAGES } from "@/lib/languages";

/** Jezik: radio list of the app languages, each shown by its own name ("Deutsch", "Русский"…). */
const ChangeLanguage = () => {
  const { changeLocalization, localization } = useLocalization();

  return (
    <Screen>
      <SubHeader title={localization.SETTINGS.changeLanguage.capture} />
      <ListGroup>
        {LANGUAGES.map((item) => (
          <ListRow
            key={item.code}
            label={item.native}
            onPress={() => changeLocalization({ code: item.code })}
            right={<Radio selected={localization.code === item.code} />}
          />
        ))}
      </ListGroup>
    </Screen>
  );
};

export default ChangeLanguage;
