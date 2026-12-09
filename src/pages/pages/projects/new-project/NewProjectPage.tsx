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
    name: z.string().trim().min(1, "Enter the project name."),
    title: z.string().trim().min(1, "Enter the project title."),
    tag: z.string(),
    startDate: z.string().min(1, "Select a start date."),
    endDate: z.string().min(1, "Select an end date."),
  })
  .refine(
    ({ startDate, endDate }) => !startDate || !endDate || endDate >= startDate,
    {
      path: ["endDate"],
      message: "End date must be on or after start date.",
    },
  );

export default function NewProjectPage() {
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
          <h2 className="section-heading">New project</h2>
          <p className="page-caption">Create new project</p>
        </header>
        <div className="page-fields">
          <Field label="Project Name" error={errors.name?.message}>
            <input {...register("name")} />
          </Field>
          <Field label="Project Title" error={errors.title?.message}>
            <input {...register("title")} />
          </Field>
          <Field label="Project Tags">
            <FormSelect
              control={control}
              name="tag"
              options={["Choice 1", "Design", "Development"]}
            />
          </Field>
          <Field label="Start Date" error={errors.startDate?.message}>
            <div className="new-project-date">
              <input type="date" required {...register("startDate")} />
              <span aria-hidden="true">Please select start date</span>
            </div>
          </Field>
          <Field label="End Date" error={errors.endDate?.message}>
            <div className="new-project-date">
              <input type="date" required {...register("endDate")} />
              <span aria-hidden="true">Please select end date</span>
            </div>
          </Field>
        </div>
        <div className="new-project-file">
          <UploadField
            title="Starting File"
            accept="image/*"
            dashPattern="20 8"
            onSelect={setFile}
            prompt={
              <>
                <span className="text-brand">Click to upload</span> or drag and
                drop
              </>
            }
            hint={
              <>
                SVG, PNG, JPG or GIF
                <br />
                <span className="text-text-muted">(max, 800x400px)</span>
              </>
            }
          />
        </div>
        <div className="page-actions">
          <Link className="page-button" data-variant="outline" to="/projects">
            Cancel
          </Link>
          <button className="page-button" type="submit">
            Create project
          </button>
        </div>
      </form>
    </div>
  );
}
