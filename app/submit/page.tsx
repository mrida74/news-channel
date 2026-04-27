"use client";

import { FormEvent, useMemo, useState } from "react";
import FormInput from "@/components/FormInput";
import TextArea from "@/components/TextArea";

type FormValues = {
  title: string;
  description: string;
  date: string;
  location: string;
  category: "Violence" | "Mob Incident";
  people: string;
  source: string;
  website: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  title: "",
  description: "",
  date: "",
  location: "",
  category: "Violence",
  people: "",
  source: "",
  website: "",
};

function isValidUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.title.trim()) {
    errors.title = "Title is required.";
  }

  if (!values.description.trim()) {
    errors.description = "Description is required.";
  } else if (values.description.trim().length < 20) {
    errors.description = "Description must be at least 20 characters.";
  }

  if (!values.date) {
    errors.date = "Date is required.";
  }

  if (!values.location.trim()) {
    errors.location = "Location is required.";
  }

  if (!values.source.trim()) {
    errors.source = "Source link is required.";
  } else if (!isValidUrl(values.source.trim())) {
    errors.source = "Please enter a valid URL (http:// or https://).";
  }

  if (values.website.trim()) {
    errors.website = "Spam detected.";
  }

  return errors;
}

export default function SubmitPage() {
  const [form, setForm] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [toastError, setToastError] = useState("");

  const canSubmit = useMemo(() => !isSubmitting, [isSubmitting]);

  function handleChange<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSuccessMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setToastError("");

    const clientErrors = validateForm(form);
    setErrors(clientErrors);

    if (Object.keys(clientErrors).length > 0) {
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as { error?: string; message?: string };

      if (!response.ok) {
        throw new Error(payload.error || "Failed to submit report. Please try again.");
      }

      setSuccessMessage("Your report has been submitted and is under review.");
      setForm(initialValues);
      setErrors({});
    } catch (error) {
      const message = error instanceof Error ? error.message : "Submission failed.";
      setToastError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-4 py-12 sm:px-6">
      <div className="mx-auto w-full max-w-150">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-[#0F172A]">Submit an Incident Report</h1>
          <p className="mt-2 text-sm text-slate-600">
            All submissions are reviewed by an admin before publication. Please include reliable
            sources.
          </p>
        </div>

        <section className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
          <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
            <FormInput
              id="title"
              label="Title"
              value={form.title}
              onChange={(event) => handleChange("title", event.target.value)}
              placeholder="Short, factual title"
              error={errors.title}
              required
            />

            <TextArea
              id="description"
              label="Description"
              value={form.description}
              onChange={(event) => handleChange("description", event.target.value)}
              placeholder="Describe what happened with factual context..."
              error={errors.description}
              required
            />

            <FormInput
              id="date"
              type="date"
              label="Date"
              value={form.date}
              onChange={(event) => handleChange("date", event.target.value)}
              error={errors.date}
              required
            />

            <FormInput
              id="location"
              label="Location"
              value={form.location}
              onChange={(event) => handleChange("location", event.target.value)}
              placeholder="City, district, or exact location"
              error={errors.location}
              required
            />

            <div className="flex flex-col gap-2">
              <label htmlFor="category" className="text-sm font-semibold text-slate-700">
                Category
              </label>
              <select
                id="category"
                className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-[#0F172A] focus:ring-2 focus:ring-slate-200"
                value={form.category}
                onChange={(event) =>
                  handleChange("category", event.target.value as FormValues["category"])
                }
              >
                <option value="Violence">Violence</option>
                <option value="Mob Incident">Mob Incident</option>
              </select>
            </div>

            <FormInput
              id="people"
              label="People Involved (Optional)"
              value={form.people}
              onChange={(event) => handleChange("people", event.target.value)}
              placeholder="Names or group details if known"
            />

            <FormInput
              id="source"
              type="url"
              label="Source Link"
              value={form.source}
              onChange={(event) => handleChange("source", event.target.value)}
              placeholder="https://example.com/source"
              error={errors.source}
              required
            />

            <div className="hidden">
              <FormInput
                id="website"
                label="Website"
                value={form.website}
                onChange={(event) => handleChange("website", event.target.value)}
                error={errors.website}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className="mt-2 w-full rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E293B] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Submitting..." : "Submit Report"}
            </button>

            {successMessage ? (
              <p className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
                {successMessage}
              </p>
            ) : null}
          </form>
        </section>
      </div>

      {toastError ? (
        <div className="fixed bottom-5 right-5 max-w-sm rounded-lg border border-red-200 bg-white p-4 shadow-lg">
          <p className="text-sm font-semibold text-red-700">Submission failed</p>
          <p className="mt-1 text-sm text-slate-600">{toastError}</p>
          <button
            className="mt-2 text-xs font-semibold text-[#0F172A]"
            onClick={() => setToastError("")}
            type="button"
          >
            Dismiss
          </button>
        </div>
      ) : null}
    </main>
  );
}
