import { UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import CloudIcon from "../../../../assets/cloud.svg?react";
import GoogleIcon from "../../../../assets/google.svg?react";
import { Avatar } from "../../../../component/Avatar";
import { Field, UploadDashedBorder } from "../../../../component/PageForm";
import { useUser } from "../../../../context/UserContext";
import "./SettingPage.css";

const fields = [
  { key: "firstName", label: "First Name", placeholder: "Enter first name" },
  { key: "lastName", label: "Last Name", placeholder: "Enter last name" },
  { key: "email", label: "Email Address", placeholder: "Enter email address" },
  { key: "username", label: "Username", placeholder: "Enter user name" },
  { key: "phone", label: "Phone No", placeholder: "Enter phone no" },
  { key: "city", label: "City", placeholder: "Enter your city" },
  { key: "country", label: "Country Name", placeholder: "Enter country name" },
  { key: "zip", label: "Zip code", placeholder: "Enter zip code" },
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
  const { user } = useUser();
  const [saved, setSaved] = useState(false);
  const [photoUrl, setPhotoUrl] = useState<string | null>();
  const photoInput = useRef<HTMLInputElement>(null);
  const { register, handleSubmit, reset } = useForm<Settings>({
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
          <h2>Setting Details</h2>
          <p className="page-caption">
            Update your photo and personal details here.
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
            Cancel
          </button>
          <button
            type="submit"
            form="personal-settings"
            className="page-button"
          >
            Save
          </button>
        </div>
      </header>
      {saved && (
        <p role="status" className="page-feedback">
          Settings saved for this visit.
        </p>
      )}
      <div className="setting-columns">
        {/* Form thông tin cá nhân của tài khoản. */}
        <form
          id="personal-settings"
          className="page-panel page-form setting-details"
          onSubmit={handleSubmit(save)}
        >
          <h5>Personal information</h5>
          <div className="w-full h-[2px] bg-divider scale-x-125"></div>
          <div className="page-fields">
            {fields.map(({ key, label, placeholder }) => (
              <Field key={key} label={label}>
                <input
                  placeholder={placeholder}
                  type={
                    key === "email" ? "email" : key === "phone" ? "tel" : "text"
                  }
                  {...register(key)}
                />
              </Field>
            ))}
          </div>
          <div className="relative">
            <Field label="Bio">
              <select {...register("format")}>
                <option>Normal Text</option>
                <option>Plain Text</option>
              </select>
            </Field>
            <p className="absolute top-[2px] left-6 text-small text-text-muted">
              (Write a short introduction)
            </p>
          </div>
          <Field label="Introduction">
            <textarea
              placeholder="Write a short introduction."
              {...register("bio")}
            />
          </Field>
          <Field label="Timezone">
            <select {...register("timezone")}>
              <option>Pacific Standard Time</option>
              <option>UTC</option>
              <option>Indochina Time</option>
            </select>
          </Field>
        </form>
        <aside className="setting-side">
          <section className="page-panel setting-photo-card">
            <h3 className="setting-photo-heading">Your Photo</h3>
            <div className="setting-photo-body">
              <div className="setting-photo">
                {photoUrl ? (
                  <img
                    className="setting-photo-preview"
                    src={photoUrl}
                    alt="Profile photo preview"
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
                  <p>Edit your photo</p>
                  <div className="setting-photo-actions">
                    <button
                      type="button"
                      disabled={photoUrl === null}
                      onClick={() => setPhotoUrl(null)}
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => photoInput.current?.click()}
                    >
                      Update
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
                  <span className="text-brand">Click to upload</span> or drag
                  and drop
                  <br />
                  SVG, PNG, JPG or GIF
                  <br />
                  <span className="text-text-muted">(max, 800x400px)</span>
                </span>
                <input
                  ref={photoInput}
                  type="file"
                  aria-label="Upload a profile photo"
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
            aria-label="Google sign-in"
          >
            <div className="setting-google-heading">
              <GoogleIcon role="img" aria-label="Google" />
              <span className="setting-connected">Connected</span>
            </div>
            <p>
              Use Google to sign in to your account.{" "}
              <a href="https://support.google.com/accounts/answer/12629094">
                Click here to learn more.
              </a>
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
