import { translateError } from "@/i18n/translateError";
import { useTranslation } from "react-i18next";
import { FormSelect } from "@/component/Select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { Field, UploadField } from "@/component/PageForm";
import { projectAdded, useAppDispatch } from "@/store";
import "./NewProjectPage.css";

const projectSchema = z
  .object({
    name: z.string().trim().min(1, "validation.enterTheProjectName"),
    title: z.string().trim().min(1, "validation.enterTheProjectTitle"),
    tag: z.string(),
    startDate: z.string().min(1, "validation.selectAStartDate"),
    endDate: z.string().min(1, "validation.selectAnEndDate"),
  })
  .refine(
    ({ startDate, endDate }) => !startDate || !endDate || endDate >= startDate,
    {
      path: ["endDate"],
      message: "validation.endDateMustBeOnOrAfter",
    },
  );

export default function NewProjectPage() {
  const { t } = useTranslation("pages");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [file, setFile] = useState<File>();
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof projectSchema>>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: "",
      title: "",
      tag: "Choice 1",
      startDate: "",
      endDate: "",
    },
  });

  function createProject(values: z.infer<typeof projectSchema>) {
    const date = values.endDate.split("-").reverse().join(".");
    dispatch(
      projectAdded({
        id: crypto.randomUUID(),
        name: values.name,
        date,
        members: 0,
        description: file ? values.title + " · " + file.name : values.title,
        color: "purple",
      }),
    );
    navigate("/projects");
  }

  return (
    <div className="new-project-wrapper">
      {/* Form tạo dự án và tải tệp khởi đầu. */}
      <form
        className="page-panel page-form"
        onSubmit={handleSubmit(createProject)}
        noValidate
      >
        <header>
          <h2 className="section-heading">{t("newProjectHeading")}</h2>
          <p className="page-caption">{t("createNewProject")}</p>
        </header>
        <div className="page-fields">
          <Field
            label={t("projectName")}
            error={translateError(t, errors.name?.message)}
          >
            <input {...register("name")} />
          </Field>
          <Field
            label={t("projectTitle")}
            error={translateError(t, errors.title?.message)}
          >
            <input {...register("title")} />
          </Field>
          <Field label={t("projectTags")}>
            <FormSelect
              control={control}
              name="tag"
              options={[
                { value: "Choice 1", label: t("option.choice1") },
                { value: "Design", label: t("option.design") },
                { value: "Development", label: t("option.development") },
              ]}
            />
          </Field>
          <Field
            label={t("startDate")}
            error={translateError(t, errors.startDate?.message)}
          >
            <div className="new-project-date">
              <input type="date" required {...register("startDate")} />
              <span aria-hidden="true">{t("pleaseSelectStartDate")}</span>
            </div>
          </Field>
          <Field
            label={t("endDate")}
            error={translateError(t, errors.endDate?.message)}
          >
            <div className="new-project-date">
              <input type="date" required {...register("endDate")} />
              <span aria-hidden="true">{t("pleaseSelectEndDate")}</span>
            </div>
          </Field>
        </div>
        <div className="new-project-file">
          <UploadField
            title={t("startingFile")}
            accept="image/*"
            dashPattern="20 8"
            onSelect={setFile}
            prompt={
              <>
                <span className="text-brand">{t("clickToUpload")}</span>{" "}
                {t("orDragAndDrop")}
              </>
            }
            hint={
              <>
                {t("svgPngJpgOrGif")}
                <br />
                <span className="text-text-muted">{t("max800x400px")}</span>
              </>
            }
          />
        </div>
        <div className="page-actions">
          <Link className="page-button" data-variant="outline" to="/projects">
            {t("cancel")}
          </Link>
          <button className="page-button" type="submit">
            {t("createProject")}
          </button>
        </div>
      </form>
    </div>
  );
}
