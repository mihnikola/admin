import { useEffect, useState } from "react";
import { Image, Text, View } from "react-native";
import usePickImage from "../../../shared-hooks/usePickImage";
import { Icon, Pressable, Skeleton } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fonts, makeStyles, radii } from "@/theme";

export default function ImageCompress({
  imageValue,
  handlePickImage,
  setImageValue,
}) {
  const styles = useStyles();
  const { localization } = useLocalization();
  const { selectedImageUri, pickImage, uploading, setUploading } =
    usePickImage(imageValue);

  // Na samom početku, ekran je "zamrznut" (komponenta vraća null)
  const [isInitialCheckDone, setIsInitialCheckDone] = useState(false);
  const [renderedUri, setRenderedUri] = useState(null);
  const [isPreloading, setIsPreloading] = useState(false);

  const removeImageHandler = () => {
    setRenderedUri(null);
    setUploading(false);
    setIsPreloading(false);
    // console.log("imageValue", imageValue);
    if (imageValue) {
      setImageValue(null);
    }
    // imageState(null);
  };
  // 1. Prvo pokretanje: Proveravamo i učitavamo inicijalnu sliku (imageValue) ako postoji
  useEffect(() => {
    if (imageValue) {
      // Ako imamo sliku od ranije, držimo ekran praznim dok je ne učitamo u pozadini
      setIsPreloading(true);
    } else {
      // Ako nema slike uopšte, odmah dozvoli prikaz ikonice (nema šta da se čeka)
      setTimeout(() => {
        setIsInitialCheckDone(true);
      }, 50);
    }
  }, []);

  // 2. Osluškivanje izbora nove slike iz hook-a
  useEffect(() => {
    if (selectedImageUri) {
      handlePickImage(selectedImageUri);
      setIsPreloading(true);
    }
  }, [selectedImageUri]);

  // Ako se prva slika ili nova slika još uvek učitava u memoriji, ekran je prazan
  // Ovde se sprečava ono prvo treperenje i prikazivanje ikonice na milisekundu
  if (!isInitialCheckDone && imageValue && !renderedUri) {
    return (
      <View style={styles.container}>
        <Skeleton width={120} height={120} radius={radii.lg} />
        {/* Nevidljivo učitavanje inicijalne slike */}
        <Image
          source={{ uri: imageValue }}
          style={{ width: 1, height: 1, opacity: 0, position: "absolute" }}
          onLoadEnd={() => {
            setRenderedUri(imageValue);
            setIsInitialCheckDone(true);
          }}
          onError={() => {
            // Ako slika pukne ili ne postoji na URL-u, pusti ikonicu
            setIsInitialCheckDone(true);
          }}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Skriveni preloader za sve NAKNADNE izmene slike (iz galerije/kamere) */}
      {isPreloading && selectedImageUri && (
        <Image
          source={{ uri: selectedImageUri }}
          style={{ width: 1, height: 1, position: "absolute", opacity: 0 }}
          onLoadEnd={() => {
            setRenderedUri(selectedImageUri);
            setIsPreloading(false);
          }}
        />
      )}

      {/* PRVI SLUČAJ: Prikazuje se TEK kada smo 100% sigurni da slika ne postoji */}
      {!renderedUri && isInitialCheckDone && (
        <Pressable onPress={pickImage} disabled={uploading || isPreloading} style={styles.empty}>
          <Icon name="camera" size="lg" color="inkMuted" />
          <Text style={styles.emptyText}>{localization.SERVICES.addPhoto}</Text>
        </Pressable>
      )}

      {/* DRUGI SLUČAJ: Prikazuje se tek kada je slika kompletno renderovana u memoriji */}
      {renderedUri && (
        <View style={styles.imageWrapper}>
          <View style={styles.defaultImgAvatar}>
            <Image source={{ uri: renderedUri }} style={styles.image} />

            <View style={styles.editButtonContainer}>
              <Pressable style={styles.editButton} onPress={removeImageHandler} hitSlop={20} accessibilityLabel="Remove">
                <Icon name="trash" size="sm" color="onPrimary" />
              </Pressable>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  container: { alignItems: "center", justifyContent: "center", paddingVertical: 16 },
  empty: {
    width: 120,
    height: 120,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: colors.lineStrong,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  emptyText: { fontFamily: fonts.sans, fontSize: 12, color: colors.inkMuted, textAlign: "center" },
  imageWrapper: { alignItems: "center" },
  defaultImgAvatar: { width: 120, height: 120 },
  image: { width: 120, height: 120, borderRadius: radii.lg, backgroundColor: colors.surfaceSunken },
  editButtonContainer: { position: "absolute", right: -6, bottom: -6 },
  editButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.bg,
  },
}));
