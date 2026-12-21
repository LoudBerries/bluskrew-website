import { useRef, useState } from "react";
import { postNetlifyForm } from "../../shared/netlify-forms.mjs";

export default function NetlifyForm({
  name,
  className,
  submitLabel = "SUBMIT BOOKING REQUEST",
  submitClassName,
  successMessage = "Booking request sent. Our team will be in touch.",
  children,
}) {
  const inFlight = useRef(false);
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    inFlight.current = true;
    setStatus("sending");
    try {
      await postNetlifyForm(new FormData(form));
      form.reset();
      setStatus("success");
    } catch {
      // Preserve every field so customers can retry without retyping.
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <form name={name} method="POST" action="/" data-netlify="true" className={className} onSubmit={handleSubmit} aria-busy={status === "sending"}>
      <input type="hidden" name="form-name" value={name} />
      {children}
      <button type="submit" className={submitClassName} disabled={status === "sending"}>
        {status === "sending" ? "SENDING…" : submitLabel}
      </button>
      <div className="netlify-form-status" role="status" aria-live="polite">
        {status === "success" && <p>{successMessage}</p>}
        {status === "error" && <p>We couldn’t confirm your submission. Your details are still here. Please retry or email <a href="mailto:booking@bluskrew.media">booking@bluskrew.media</a>.</p>}
      </div>
    </form>
  );
}
