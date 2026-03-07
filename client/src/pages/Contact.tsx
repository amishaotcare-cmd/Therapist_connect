import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useState } from "react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

// ⚠️ REPLACE THIS with your actual Formspree endpoint after signing up at formspree.io
const FORMSPREE_ENDPOINT = "https://formspree.io/f/maqpnnep";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        setError("Something went wrong. Please try again or reach out via WhatsApp.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main className="pt-12 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">Get in Touch</h1>
            <p className="text-lg text-muted-foreground">
              Have questions? Ready to book a session? I'm here to help.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="grid gap-6">
                <Card className="p-6 border-border/50 shadow-sm flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary"><Phone size={24} /></div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Phone / WhatsApp</h3>
                    <p className="text-muted-foreground mb-2">Available for booking inquiries</p>
                    <a href="https://wa.me/919372603538" className="text-primary font-semibold hover:underline">Chat on WhatsApp</a>
                  </div>
                </Card>
                <Card className="p-6 border-border/50 shadow-sm flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary"><Mail size={24} /></div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email</h3>
                    <p className="text-muted-foreground mb-2">For general queries and reports</p>
                    <a href="mailto:amisha.otcare@gmail.com" className="text-primary font-semibold hover:underline">amisha.otcare@gmail.com</a>
                  </div>
                </Card>
                <Card className="p-6 border-border/50 shadow-sm flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary"><MapPin size={24} /></div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Service Areas</h3>
                    <p className="text-muted-foreground">
                      <strong>Home Visits:</strong> Mumbai (Andheri, Juhu, Goregaon, Malad)<br/>
                      <strong>Online:</strong> Available Worldwide
                    </p>
                  </div>
                </Card>
                <Card className="p-6 border-border/50 shadow-sm flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary"><Clock size={24} /></div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Availability</h3>
                    <p className="text-muted-foreground">
                      Monday - Saturday: 7:30 PM - 9:30 PM<br/>
                      Sunday: By prior appointment only
                    </p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-border/50">
              <h2 className="font-heading text-2xl font-bold mb-6">Send a Message</h2>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <div className="bg-green-100 p-4 rounded-full text-green-600">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="font-heading text-xl font-bold">Message Sent!</h3>
                  <p className="text-muted-foreground">Thank you for reaching out. Amisha will get back to you shortly.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-primary font-semibold hover:underline text-sm mt-2"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} className="rounded-xl bg-background/50 border-border focus:ring-primary" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="john@example.com" {...field} className="rounded-xl bg-background/50 border-border focus:ring-primary" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+91 98765 43210" {...field} className="rounded-xl bg-background/50 border-border focus:ring-primary" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>How can I help?</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell me a bit about your needs..."
                              className="min-h-[120px] rounded-xl bg-background/50 border-border focus:ring-primary resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {error && <p className="text-sm text-red-500 bg-red-50 p-3 rounded-lg">{error}</p>}
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 rounded-xl text-lg shadow-lg shadow-primary/20 disabled:opacity-60"
                    >
                      <Send className="mr-2 h-5 w-5" />
                      {submitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </Form>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
