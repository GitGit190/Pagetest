import { translateError } from "@/i18n/translateError";
import { useTranslation } from "react-i18next";
import { useFormContext } from "react-hook-form";
import { UploadField } from "@/component/PageForm";
import type { ProductValues } from "@/type/product";

export function MediaStep({
  onUploading,
}: {
  onUploading: (busy: boolean) => void;
}) {
  const { t } = useTranslation("commerce");
  const {
    watch,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useFormContext<ProductValues>();
  const thumbnail = watch("thumbnail");

  function selectImage(file: File) {
    if (
      !["image/jpeg", "image/png"].includes(file.type) ||
      file.size > 1024 * 1024
    ) {
      setError("thumbnail", {
        message: "validation.chooseAJpgOrPngImageUp",
      });
      return;
    }
    const reader = new FileReader();
    onUploading(true);
    reader.onload = () => {
      clearErrors("thumbnail");
      setValue("thumbnail", String(reader.result));
    };
    reader.onerror = () =>
      setError("thumbnail", { message: "validation.couldNotOpenTheImage" });
    reader.onloadend = () => onUploading(false);
    reader.readAsDataURL(file);
  }

  return (
    <>
      <h2>{t("media")}</h2>
      <div className="add-product-upload">
        <UploadField
          title={t("productImage")}
          accept="image/jpeg,image/png"
          onSelect={selectImage}
          dashPattern="5 5"
          hint="Support: JPG, JPEG, PNG"
          prompt={
            <>
              {t("dropYourImageHereOr")}{" "}
              <span className="text-brand">{t("browse")}</span>
            </>
          }
        />
        {errors.thumbnail && (
          <small role="alert">
            {translateError(t, errors.thumbnail.message)}
          </small>
        )}
        {thumbnail && <img src={thumbnail} alt={t("productPreview")} />}
      </div>
    </>
  );
}
