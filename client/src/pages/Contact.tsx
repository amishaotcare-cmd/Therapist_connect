import { useState, type FormEvent } from "react";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { email, homeVisitCity, languages, onlineServices, whatsappBookingUrl } from "@/lib/practice";

export default function Contact() {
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
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl md:text-5xl">Get in Touch</h1>
        <p className="text-lg text-muted-foreground">
          Ask a question or request a consultation with Amisha.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <Card className="flex gap-4 p-5 sm:p-7">
            <MessageCircle className="shrink-0 text-primary" />
            <div>
              <h2 className="mb-1 text-lg">WhatsApp</h2>
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                Chat with Amisha on WhatsApp
              </a>
            </div>
          </Card>
          <Card className="flex gap-4 p-5 sm:p-7">
            <Mail className="shrink-0 text-primary" />
            <div>
              <h2 className="mb-1 text-lg">Email</h2>
              <a
                href={`mailto:${email}`}
                className="font-semibold text-primary hover:underline [overflow-wrap:anywhere]"
              >
                {email}
              </a>
            </div>
          </Card>
          <Card className="flex gap-4 p-5 sm:p-7">
            <MapPin className="shrink-0 text-primary" />
            <div>
              <h2 className="mb-1 text-lg">Session Options</h2>
              <p className="text-muted-foreground">
                <strong>Home visits:</strong> {homeVisitCity}
                <br />
                <strong>Online:</strong> {onlineServices}
                <br />
                <strong>Languages:</strong> {languages}
              </p>
            </div>
          </Card>
          <Card className="flex gap-4 p-5 sm:p-7">
            <Clock className="shrink-0 text-primary" />
            <div>
              <h2 className="mb-1 text-lg">Availability</h2>
              <p className="text-muted-foreground">
                Monday–Saturday: 9:00 AM – 6:00 PM IST
                <br />
                Sunday: By prior appointment only
              </p>
            </div>
          </Card>
        </div>
        <form
          action="https://formspree.io/f/maqpnnep"
          method="post"
          onSubmit={sendMessage}
          onInput={() => setStatus("idle")}
          aria-busy={sending}
          className="space-y-5 rounded-3xl border bg-white p-5 shadow-sm sm:p-8"
        >
          <h2 className="text-2xl">Send a Message</h2>
          <p className="text-muted-foreground">
            This form sends your inquiry to Amisha through Formspree. For
            privacy, please leave out medical details.
          </p>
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
            className="w-full rounded-xl py-3 text-base hover:bg-primary/90"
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
              We couldn’t confirm delivery. Please try again or contact Amisha
              by email or WhatsApp.
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
