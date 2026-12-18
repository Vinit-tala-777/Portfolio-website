import * as React from "react"
import { portfolioConfig } from "@/data/portfolio"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { FadeIn } from "@/components/animations/FadeIn"
import {
  Send,
  Mail,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
} from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons"

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export function Contact() {
  const { contact, socials } = portfolioConfig

  const [formData, setFormData] = React.useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [errors, setErrors] = React.useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitStatus, setSubmitStatus] = React.useState<
    "idle" | "success" | "error"
  >("idle")

  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name."
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters."
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address."
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = "Please enter a valid email address (e.g., name@example.com)."
      }
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject."
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = "Subject must be at least 3 characters."
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please write a message."
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters."
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    if (submitStatus !== "idle") {
      setSubmitStatus("idle")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus("idle")

    // Realistic client-side simulation without fabricating a fake network success
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus("success")
    }, 800)
  }

  const hasSocials = Boolean(socials.github || socials.linkedin || socials.email)

  return (
    <section
      id="contact"
      aria-label="Contact Section"
      className="relative py-24 sm:py-32 overflow-hidden border-t border-purple-500/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching Reference Image */}
        <FadeIn direction="up">
          <div className="flex items-center justify-between pb-8 border-b border-purple-500/15">
            <div>
              <p className="text-xs font-mono font-semibold text-purple-400 uppercase tracking-widest mb-1">
                Reach Out & Connect
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
                {contact.title}
              </h2>
            </div>
            <div className="text-4xl sm:text-6xl md:text-7xl font-display font-black text-purple-600/30 select-none">
              {contact.sectionNumber}
            </div>
          </div>
        </FadeIn>

        {/* Content Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Info & Connect */}
          <div className="lg:col-span-5 space-y-8">
            <FadeIn direction="up" delay={0.1}>
              <div className="space-y-4">
                <h3 className="text-2xl font-heading font-bold text-white">
                  Let's Connect
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {contact.subtitle}
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {contact.invitation}
                </p>
              </div>
            </FadeIn>

            {/* Stylized Script Accent (Inspired by Reference) */}
            <FadeIn direction="up" delay={0.2}>
              <div className="p-4 rounded-2xl bg-purple-950/20 border border-purple-500/20 backdrop-blur-md">
                <p className="text-base text-purple-300 font-medium italic">
                  "Let's build something amazing together."
                </p>
                <div className="mt-2 flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                  <span>MCA Student & Frontend Enthusiast</span>
                </div>
              </div>
            </FadeIn>

            {/* Social Links when configured */}
            <FadeIn direction="up" delay={0.3}>
              <div className="space-y-3">
                <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">
                  Profiles & Channels
                </h4>

                {hasSocials ? (
                  <div className="space-y-2">
                    {socials.email && (
                      <a
                        href={`mailto:${socials.email}`}
                        className="flex items-center gap-3 p-3 rounded-xl bg-zinc-950/60 border border-purple-500/15 hover:border-purple-400/40 text-sm text-zinc-200 transition-colors"
                      >
                        <Mail className="h-4 w-4 text-purple-400" />
                        <span>{socials.email}</span>
                      </a>
                    )}
                    {socials.github && (
                      <a
                        href={socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-xl bg-zinc-950/60 border border-purple-500/15 hover:border-purple-400/40 text-sm text-zinc-200 transition-colors"
                      >
                        <GithubIcon className="h-4 w-4 text-purple-400" />
                        <span>GitHub Profile</span>
                      </a>
                    )}
                    {socials.linkedin && (
                      <a
                        href={socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-xl bg-zinc-950/60 border border-purple-500/15 hover:border-purple-400/40 text-sm text-zinc-200 transition-colors"
                      >
                        <LinkedinIcon className="h-4 w-4 text-purple-400" />
                        <span>LinkedIn Profile</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-zinc-900/50 border border-purple-500/15 text-xs text-zinc-400 leading-relaxed font-mono">
                    <p>
                      Social profile URLs can be configured directly in{" "}
                      <span className="text-purple-300">src/data/portfolio.ts</span>.
                    </p>
                  </div>
                )}
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <FadeIn direction="up" delay={0.2}>
              <div className="rounded-2xl border border-purple-500/20 bg-zinc-950/80 p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Name Field */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="block text-xs font-mono font-medium text-zinc-300 uppercase tracking-wider"
                    >
                      Your Name <span className="text-purple-400">*</span>
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="e.g. Alex Carter"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={errors.name ? "border-red-500/60 focus-visible:ring-red-500/30" : ""}
                    />
                    {errors.name && (
                      <p id="name-error" className="text-xs text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="block text-xs font-mono font-medium text-zinc-300 uppercase tracking-wider"
                    >
                      Email Address <span className="text-purple-400">*</span>
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="e.g. alex@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={errors.email ? "border-red-500/60 focus-visible:ring-red-500/30" : ""}
                    />
                    {errors.email && (
                      <p id="email-error" className="text-xs text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Subject Field */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="subject"
                      className="block text-xs font-mono font-medium text-zinc-300 uppercase tracking-wider"
                    >
                      Subject <span className="text-purple-400">*</span>
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="e.g. Frontend Collaboration / Job Opportunity"
                      value={formData.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "subject-error" : undefined}
                      className={errors.subject ? "border-red-500/60 focus-visible:ring-red-500/30" : ""}
                    />
                    {errors.subject && (
                      <p id="subject-error" className="text-xs text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="message"
                      className="block text-xs font-mono font-medium text-zinc-300 uppercase tracking-wider"
                    >
                      Message <span className="text-purple-400">*</span>
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Write your message or inquiry here..."
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={errors.message ? "border-red-500/60 focus-visible:ring-red-500/30" : ""}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-xs text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    variant="glow"
                    size="lg"
                    className="w-full justify-center gap-2 font-semibold tracking-wide"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Validating Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>
                </form>

                {/* Honest Submission Status Communication */}
                {submitStatus === "success" && (
                  <div className="mt-5 p-4 rounded-xl bg-purple-950/60 border border-purple-400/40 text-purple-200 animate-in fade-in duration-300">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-purple-400 shrink-0 mt-0.5" />
                      <div className="space-y-1 text-xs">
                        <p className="font-semibold text-white">
                          Form Validation Passed!
                        </p>
                        <p className="text-zinc-300 leading-relaxed">
                          Note: This portfolio is currently running in frontend mode without an active email backend service. Your message format has been successfully validated on the client.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
