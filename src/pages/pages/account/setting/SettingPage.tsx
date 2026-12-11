import { useTranslation } from "react-i18next";
import { FormSelect } from "@/component/Select";
import { UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import CloudIcon from "@/assets/cloud.svg?react";
import GoogleIcon from "@/assets/google.svg?react";
import { Avatar } from "@/component/Avatar";
import { Field, UploadDashedBorder } from "@/component/PageForm";
import { useUser } from "@/context/UserContext";
import "./SettingPage.css";

const fields = [
  {
    key: "firstName",
    label: "copy.firstNameTitle",
    placeholder: "copy.enterFirstName",
  },
  {
    key: "lastName",
    label: "copy.lastNameTitle",
    placeholder: "copy.enterLastName",
  },
  {
    key: "email",
    label: "copy.emailAddressTitle",
    placeholder: "copy.enterEmailAddress",
  },
  {
    key: "username",
    label: "copy.username",
    placeholder: "copy.enterUserName",
  },
  {
    key: "phone",
    label: "copy.phoneNoTitle",
    placeholder: "copy.enterPhoneNo",
  },
  { key: "city", label: "copy.city", placeholder: "copy.enterYourCity" },
  {
    key: "country",
    label: "copy.countryNameTitle",
    placeholder: "copy.enterCountryName",
  },
  { key: "zip", label: "copy.zipCode", placeholder: "copy.enterZipCode" },
] as const;

type Settings = Record<(typeof fields)[number]["key"], string> & {
  bio: string;
  timezone: string;
  format: string;
};
const defaults: Settings = {
  firstName: "",
  lastName: "",
  email: "",
  username: "",
  phone: "",
  city: "",
  country: "",
  zip: "",
  bio: "",
  timezone: "Pacific Standard Time",
  format: "Normal Text",
};

export default function SettingPage() {
  const { t } = useTranslation("pages");
  const { user } = useUser();
  const [saved, setSaved] = useState(false);
  const [photoUrl, setPhotoUrl] = useState<string | null>();
  const photoInput = useRef<HTMLInputElement>(null);
  const { control, register, handleSubmit, reset } = useForm<Settings>({
    defaultValues: user
      ? {
          ...defaults,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          username: user.username,
          phone: user.phone,
          city: user.address.city,
          country: user.address.country,
          zip: user.address.postalCode,
        }
      : defaults,
  });

  useEffect(() => {
    if (photoUrl) return () => URL.revokeObjectURL(photoUrl);
  }, [photoUrl]);

  function selectPhoto(file?: File) {
    if (file && /\.(svg|png|jpe?g|gif)$/i.test(file.name)) {
      setPhotoUrl(URL.createObjectURL(file));
    }
  }

  function save(values: Settings) {
    reset(values);
    setSaved(true);
  }

  return (
    <div className="page-stack">
      <header className="page-heading-row">
        <div>
          <h2>{t("settingDetails")}</h2>
          <p className="page-caption">
            {t("updateYourPhotoAndPersonalDetailsHere")}
          </p>
        </div>
        <div className="page-actions">
          <button
            type="button"
            className="page-button"
            data-variant="outline-dark"
            onClick={() => {
              reset();
              setSaved(false);
            }}
          >
            {t("cancel")}
          </button>
          <button
            type="submit"
            form="personal-settings"
            className="page-button"
          >
            {t("save")}
          </button>
        </div>
      </header>
      {saved && (
        <p role="status" className="page-feedback">
          {t("settingsSavedForThisVisit")}
        </p>
      )}
      <div className="setting-columns">
        {/* Form thông tin cá nhân của tài khoản. */}
        <form
          id="personal-settings"
          className="page-panel page-form setting-details"
          onSubmit={handleSubmit(save)}
        >
          <h5>{t("personalInformation")}</h5>
          <div className="w-full h-[2px] bg-divider scale-x-125"></div>
          <div className="page-fields">
            {fields.map(({ key, label, placeholder }) => (
              <Field key={key} label={t(label)}>
                <input
                  placeholder={t(placeholder)}
                  type={
                    key === "email" ? "email" : key === "phone" ? "tel" : "text"
                  }
                  {...register(key)}
                />
              </Field>
            ))}
          </div>
          <div className="relative">
            <Field label={t("bio")}>
              <FormSelect
                control={control}
                name="format"
                options={[
                  { value: "Normal Text", label: t("option.normalText") },
                  { value: "Plain Text", label: t("option.plainText") },
                ]}
              />
            </Field>
            <p className="absolute top-[2px] left-6 text-small text-text-muted">
              {t("writeAShortIntroduction")}
            </p>
          </div>
          <Field label={t("introduction")}>
            <textarea
              placeholder={t("writeAShortIntroductionLabel")}
              {...register("bio")}
            />
          </Field>
          <Field label={t("timezone")}>
            <FormSelect
              control={control}
              name="timezone"
              options={[
                {
                  value: "Pacific Standard Time",
                  label: t("option.pacificStandardTime"),
                },
                { value: "UTC", label: t("option.utc") },
                { value: "Indochina Time", label: t("option.indochinaTime") },
              ]}
            />
          </Field>
        </form>
        <aside className="setting-side">
          <section className="page-panel setting-photo-card">
            <h3 className="setting-photo-heading">{t("yourPhoto")}</h3>
            <div className="setting-photo-body">
              <div className="setting-photo">
                {photoUrl ? (
                  <img
                    className="setting-photo-preview"
                    src={photoUrl}
                    alt={t("profilePhotoPreview")}
                  />
                ) : photoUrl === null ? (
                  <span
                    className="setting-photo-placeholder"
                    aria-hidden="true"
                  >
                    <UserRound size={14} />
                  </span>
                ) : (
                  <Avatar
                    name={
                      user ? `${user.firstName} ${user.lastName}` : "Arda Cruz"
                    }
                    image={user?.image}
                  />
                )}
                <div>
                  <p>{t("editYourPhoto")}</p>
                  <div className="setting-photo-actions">
                    <button
                      type="button"
                      disabled={photoUrl === null}
                      onClick={() => setPhotoUrl(null)}
                    >
                      {t("delete")}
                    </button>
                    <button
                      type="button"
                      onClick={() => photoInput.current?.click()}
                    >
                      {t("update")}
                    </button>
                  </div>
                </div>
              </div>
              <label
                className="setting-photo-upload"
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  selectPhoto(event.dataTransfer.files[0]);
                }}
              >
                <UploadDashedBorder />
                <CloudIcon aria-hidden="true" />
                <span>
                  <span className="text-brand">{t("clickToUpload")}</span>{" "}
                  {t("orDragAndDrop")}
                  <br />
                  {t("svgPngJpgOrGif")}
                  <br />
                  <span className="text-text-muted">{t("max800x400px")}</span>
                </span>
                <input
                  ref={photoInput}
                  type="file"
                  aria-label={t("uploadAProfilePhoto")}
                  accept=".svg,.png,.jpg,.jpeg,.gif"
                  onChange={(event) => {
                    selectPhoto(event.currentTarget.files?.[0]);
                    event.currentTarget.value = "";
                  }}
                />
              </label>
            </div>
          </section>
          <section
            className="page-panel setting-google-card"
            aria-label={t("googleSignIn")}
          >
            <div className="setting-google-heading">
              <GoogleIcon role="img" aria-label="Google" />
              <span className="setting-connected">{t("connected")}</span>
            </div>
            <p>
              {t("useGoogleToSignInToYour")}{" "}
              <a href="https://support.google.com/accounts/answer/12629094">
                {t("clickHereToLearnMore")}
              </a>
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
