"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Section, SectionHeading } from "./Section";
import { linkProps, socials } from "./SocialMedia";
import { BackgroundBeams } from "./ui/background-beams";
import { CardSpotlight } from "./ui/card-spotlight";
import { MovingBorder } from "./ui/moving-border";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

const schema = z.object({
  name: z.string().min(1, "Please enter your name"),
  email: z.string().email("Enter valid email"),
  message: z
    .string()
    .min(10, "Please enter your message")
    .max(500, "Message too long (max 500 characters)"),
});

const fieldClass =
  "h-11 border-white/10 bg-zinc-950/60 text-white placeholder:text-zinc-500 focus-visible:ring-1 focus-visible:ring-emerald-400/60 focus-visible:ring-offset-0";

export function Contact() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function sendMessage() {
    const values = form.getValues();
    const website =
      (document.getElementById("website") as HTMLInputElement | null)?.value ??
      "";
    mutation.mutate({ ...values, website });
  }

  const mutation = useMutation({
    // posts to our own API route; the Discord webhook stays server-side
    mutationFn: async (payload: {
      name: string;
      email: string;
      message: string;
      website: string;
    }) => {
      const response = await axios.post("/api/contact", payload);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Message sent successfully!");
      form.reset();
    },
    onError: (err) => {
      const status = axios.isAxiosError(err) ? err.response?.status : 0;
      toast.error(
        status === 429
          ? "Too many messages — please try again in a few minutes."
          : "Something went wrong. Please try again."
      );
    },
  });

  const errors = form.formState.errors;

  return (
    <Section id="contact" background={<BackgroundBeams />}>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's work together"
            description="Have a role, a project or an idea in mind? Send me a message and I'll get back to you as soon as I can."
          />
          <ul className="space-y-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...linkProps(s.href)}
                  className="group inline-flex items-center gap-3 text-sm text-zinc-400 transition-colors hover:text-white"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-md border border-white/10 group-hover:border-white/20">
                    <Icon icon={s.icon} width="18" />
                  </span>
                  {s.display}
                  <Icon
                    icon="lucide:arrow-up-right"
                    width="14"
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <motion.form
          onSubmit={form.handleSubmit(sendMessage)}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {/* honeypot — hidden from people, bots tend to fill it */}
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
          />
          <CardSpotlight className="p-6 sm:p-8" radius={400}>
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-zinc-300">
                    Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Jane Doe"
                    className={fieldClass}
                    {...form.register("name")}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-zinc-300">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    className={fieldClass}
                    {...form.register("email")}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-zinc-300">
                  Message
                </Label>
                <Textarea
                  id="message"
                  placeholder="Tell me a little about what you need…"
                  rows={6}
                  className={`${fieldClass} h-auto resize-none`}
                  {...form.register("message")}
                />
                {errors.message && (
                  <p className="text-sm text-red-400">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <MovingBorder
                disabled={mutation.isPending || mutation.isSuccess}
                type="submit"
                className="h-11 w-full disabled:cursor-not-allowed disabled:opacity-70"
                innerClassName="bg-white text-sm font-medium text-zinc-950 transition-colors group-hover:bg-zinc-200"
              >
                {mutation.isPending ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-950 border-t-transparent" />
                    Sending…
                  </>
                ) : mutation.isSuccess ? (
                  <>
                    <Icon icon="lucide:check" width="18" />
                    Message sent
                  </>
                ) : (
                  <>
                    Send message
                    <Icon icon="lucide:send" width="16" />
                  </>
                )}
              </MovingBorder>
            </div>
          </CardSpotlight>
        </motion.form>
      </div>
    </Section>
  );
}
