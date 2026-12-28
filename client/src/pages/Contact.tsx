import type { FormEvent } from "react";
import { Clock, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { email } from "@/lib/practice";

function openDraft(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const phone = String(fields.get("phone")).trim();
  const message = String(fields.get("message")).trim();

  const body = [
    message,
    "",
    String(fields.get("name")).trim(),
    `Email: ${fields.get("email")}`,
    ...(phone ? [`Phone: ${phone}`] : []),
  ].join("\r\n");
  window.location.href = `mailto:${email}?subject=Consultation%20inquiry&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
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
              <h2 className="mb-1 text-lg">Service Areas</h2>
              <p className="text-muted-foreground">
                <strong>Home visits:</strong> Mumbai (Andheri, Juhu, Goregaon,
                Malad)
                <br />
                <strong>Online:</strong> Worldwide
              </p>
            </div>
          </Card>
          <Card className="flex gap-4 p-5 sm:p-7">
            <Clock className="shrink-0 text-primary" />
            <div>
              <h2 className="mb-1 text-lg">Availability</h2>
              <p className="text-muted-foreground">
                Monday – Saturday: 7:30 PM – 9:30 PM
                <br />
                Sunday: By prior appointment only
              </p>
            </div>
          </Card>
        </div>
        <form
          onSubmit={openDraft}
          className="space-y-5 rounded-3xl border bg-white p-5 shadow-sm sm:p-8"
        >
          <h2 className="text-2xl">Prepare an email</h2>
          <p className="text-muted-foreground">
            Review and send your message in your email app. For privacy, please
            leave out medical details.
          </p>
          <div>
            <label htmlFor="name" className="font-medium">
              Full name
            </label>
            <Input
              id="name"
              name="name"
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
            className="w-full rounded-xl py-3 text-base hover:bg-primary/90"
          >
            <Mail /> Open email draft
          </Button>
          <p className="text-sm text-muted-foreground">
            If your email app doesn’t open, copy your message and email {email}{" "}
            directly.
          </p>
        </form>
      </div>
    </main>
  );
}
