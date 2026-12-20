import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import Seo from "@/components/Seo";
import { PageHeader } from "@/components/Blocks";
import { services, site } from "@/lib/site";

type Field = "name" | "organisation" | "email" | "service" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (!data.name) errors.name = "Enter your name.";
  if (!data.organisation) errors.organisation = "Enter your organisation.";
  if (!data.email) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(data.email)) errors.email = "Enter an email address in the format name@example.com.";
  if (!data.service) errors.service = "Choose a service.";
  if (!data.message) errors.message = "Enter a message.";
  return errors;
}

const Contact = () => {
  const [params] = useSearchParams();
  const [service, setService] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Preselect the service from ?service=, after hydration so server and client markup match.
  useEffect(() => {
    const wanted = params.get("service");
    if (wanted && services.some((s) => s.value === wanted)) setService(wanted);
  }, [params]);

  useEffect(() => {
    if (status === "sent" || status === "failed") statusRef.current?.focus();
  }, [status]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = {
      name: String(fd.get("name") ?? "").trim(),
      organisation: String(fd.get("organisation") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      service: String(fd.get("service") ?? ""),
      message: String(fd.get("message") ?? "").trim(),
    };
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: String(fd.get("website") ?? "") }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
      setService("");
    } catch {
      setStatus("failed");
    }
  };

  const describedBy = (f: Field) => (errors[f] ? `${f}-error` : undefined);
  const fieldError = (f: Field) =>
    errors[f] ? (
      <p id={`${f}-error`} className="field-error">
        {errors[f]}
      </p>
    ) : null;

  return (
    <>
      <Seo
        title="Contact"
        description="Send GradTensor an enquiry about enterprise AI capability and training, or independent AI evaluation."
        path="/contact"
      />

      <PageHeader title="Contact">
        <p>
          Write to us about an evaluation or a training engagement. Use the form, or email {site.email}.
        </p>
      </PageHeader>

      <div className="page pb-6">
        <div ref={statusRef} tabIndex={-1} aria-live="polite" className="max-w-2xl outline-none">
          {status === "sent" && <p className="notice notice-success">Thank you. Your enquiry has been sent.</p>}
          {status === "failed" && (
            <p className="notice notice-error">Your enquiry could not be sent. Please email {site.email}.</p>
          )}
        </div>

        <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-4 max-w-2xl space-y-6" aria-label="Enquiry">
          <div>
            <label htmlFor="name" className="label">
              Name
            </label>
            <input id="name" name="name" type="text" autoComplete="name" required className="input"
              aria-invalid={!!errors.name} aria-describedby={describedBy("name")} />
            {fieldError("name")}
          </div>

          <div>
            <label htmlFor="organisation" className="label">
              Organisation
            </label>
            <input id="organisation" name="organisation" type="text" autoComplete="organization" required
              className="input" aria-invalid={!!errors.organisation} aria-describedby={describedBy("organisation")} />
            {fieldError("organisation")}
          </div>

          <div>
            <label htmlFor="email" className="label">
              Email
            </label>
            <input id="email" name="email" type="email" autoComplete="email" required className="input"
              aria-invalid={!!errors.email} aria-describedby={describedBy("email")} />
            {fieldError("email")}
          </div>

          <div>
            <label htmlFor="service" className="label">
              Which service
            </label>
            <select id="service" name="service" required className="input" value={service}
              onChange={(e) => setService(e.target.value)}
              aria-invalid={!!errors.service} aria-describedby={describedBy("service")}>
              <option value="">Choose a service</option>
              {services.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            {fieldError("service")}
          </div>

          <div>
            <label htmlFor="message" className="label">
              Message
            </label>
            <textarea id="message" name="message" rows={7} required maxLength={5000} className="input"
              aria-invalid={!!errors.message} aria-describedby={describedBy("message")} />
            {fieldError("message")}
          </div>

          {/* Spam trap: hidden from people and assistive technology, often filled in by bots. */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <button type="submit" className="button" disabled={status === "sending"}>
            {status === "sending" ? "Sending" : "Send enquiry"}
          </button>
        </form>
      </div>
    </>
  );
};

export default Contact;
