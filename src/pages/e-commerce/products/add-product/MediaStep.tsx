import { useFormContext } from "react-hook-form";
import { UploadField } from "@/component/PageForm";
import type { ProductValues } from "@/type/product";

export function MediaStep({
  onUploading,
}: {
  onUploading: (busy: boolean) => void;
}) {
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
        message: "Choose a JPG or PNG image up to 1 MB.",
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
      setError("thumbnail", { message: "Could not open the image." });
    reader.onloadend = () => onUploading(false);
    reader.readAsDataURL(file);
  }

  return (
    <>
      <h2>Media</h2>
      <div className="add-product-upload">
        <UploadField
          title="Product image"
          accept="image/jpeg,image/png"
          onSelect={selectImage}
          dashPattern="5 5"
          hint="Support: JPG, JPEG, PNG"
          prompt={
            <>
              Drop your image here or <span className="text-brand">Browse</span>
            </>
          }
        />
        {errors.thumbnail && (
          <small role="alert">{errors.thumbnail.message}</small>
        )}
        {thumbnail && <img src={thumbnail} alt="Product preview" />}
      </div>
    </>
  );
}
