import { useState, type FormEvent } from "react";
import { Clock, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingLink } from "@/components/BookingLink";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { email, fullName, homeVisitCity, languages, onlineServices } from "@/lib/practice";

export function ContactDetails() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const sending = status === "sending";

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6" data-reveal="">
          <h2 className="display">Get in <em>touch</em></h2>
          <p className="text-lg text-muted-foreground">
            Ask a question or request a consultation with {fullName}.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <BookingLink />
            <a href="#message-form" className="inline-action">Send a message</a>
          </div>
          <section className="flex gap-4 border-t pt-6">
            <Mail className="shrink-0 text-primary" />
            <div>
              <h3 className="mb-1 text-2xl">Email</h3>
              <a
                href={`mailto:${email}`}
                className="font-semibold text-primary hover:underline [overflow-wrap:anywhere]"
              >
                {email}
              </a>
            </div>
          </section>
          <section className="flex gap-4">
            <MapPin className="shrink-0 text-primary" />
            <div>
              <h3 className="mb-1 text-2xl">Session options</h3>
              <p className="text-muted-foreground">
                <strong>Home visits:</strong> {homeVisitCity}
                <br />
                <strong>Online:</strong> {onlineServices}
                <br />
                <strong>Languages:</strong> {languages}
              </p>
            </div>
          </section>
          <section className="flex gap-4">
            <Clock className="shrink-0 text-primary" />
            <div>
              <h3 className="mb-1 text-2xl">Availability</h3>
              <p className="text-muted-foreground">
                Monday–Saturday: 9:00 AM – 6:00 PM IST
                <br />
                Sunday: By prior appointment only
              </p>
            </div>
          </section>
        </div>
        <form
          id="message-form"
          data-reveal=""
          tabIndex={-1}
          action="https://formspree.io/f/maqpnnep"
          method="post"
          onSubmit={sendMessage}
          onInput={() => setStatus("idle")}
          aria-busy={sending}
          className="paper-panel space-y-5"
        >
          <h3 className="flex items-center justify-between gap-2 text-3xl">
            Send a message
            <svg className={`envelope ${status}`} width="56" height="44" viewBox="0 0 56 44" aria-hidden="true">
              <rect x="1" y="7" width="54" height="36" rx="5" fill="#dfa03c" />
              <path d="M1 11Q1 7 6 7H50Q55 7 55 11L28 32Z" fill="#ffe0a4" />
              <path d="M2 42L23 24 28 28 33 24 54 42" fill="#ffca6b" />
              <path d="M28 33C11 22 24 16 28 23 32 16 45 22 28 33Z" fill="#b3513e" />
            </svg>
          </h3>
          <div>
            <label htmlFor="name" className="font-medium">
              Full name
            </label>
            <Input
              id="name"
              name="name"
              readOnly={sending}
              autoComplete="name"
              required
              minLength={2}
              maxLength={80}
              pattern=".*\S.*\S.*"
              className="mt-2"
            />
          </div>
          <div>
            <label htmlFor="email" className="font-medium">
              Email
            </label>
            <Input
              id="email"
              name="email"
              readOnly={sending}
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              className="mt-2"
            />
          </div>
          <div>
            <label htmlFor="phone" className="font-medium">
              Phone number (optional)
            </label>
            <Input
              id="phone"
              name="phone"
              readOnly={sending}
              type="tel"
              autoComplete="tel"
              maxLength={25}
              pattern="\+?(?:[\s\(\)\-]*[0-9]){7,15}[\s\)]*"
              title="Enter 7 to 15 digits, including your country code."
              className="mt-2"
            />
          </div>
          <div>
            <label htmlFor="message" className="font-medium">
              How can I help?
            </label>
            <Textarea
              id="message"
              name="message"
              readOnly={sending}
              required
              minLength={10}
              maxLength={600}
              onInput={({ currentTarget }) => {
                currentTarget.setCustomValidity(
                  currentTarget.value.trim().length < 10
                    ? "Please enter at least 10 characters."
                    : "",
                );
              }}
              className="mt-2 min-h-28"
            />
          </div>
          <Button
            type="submit"
            disabled={sending}
            className="w-full rounded-full py-3 text-base hover:bg-primary/90"
          >
            <Mail /> {sending ? "Sending…" : "Send Message"}
          </Button>
          {status === "sent" && (
            <p role="status" className="font-medium text-primary">
              Thank you! Your message has been sent.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="text-red-800">
              We couldn’t confirm delivery. Please try again or contact {fullName} by email or WhatsApp.
            </p>
          )}
        </form>
      </div>
  );
}
