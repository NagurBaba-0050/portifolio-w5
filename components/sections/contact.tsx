'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Loader2, Mail, Phone, Send } from 'lucide-react'
import { useActionState, useState } from 'react'
import { toast } from 'sonner'
import { sendMessage, type ContactState } from '@/app/actions'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Magnetic, RevealGroup, RevealItem, SectionHeading } from '@/components/motion-primitives'
import { person } from '@/lib/data'
import { cn } from '@/lib/utils'

function CopyRow({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="glass group relative flex items-center gap-3 rounded-xl p-3 pl-4 transition-colors hover:border-primary/60 focus-within:border-primary/60">
      <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
        <a
          href={href}
          aria-label={`${label === 'Email' ? 'Send an email to' : 'Call'} ${value}`}
          className="truncate text-sm outline-none transition-colors after:absolute after:inset-0 after:rounded-xl after:content-[''] group-hover:text-primary"
        >
          {value}
        </a>
      </div>
      <button
        type="button"
        aria-label={`Copy ${label.toLowerCase()}`}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value)
            setCopied(true)
            toast.success(`${label} copied to clipboard`)
            setTimeout(() => setCopied(false), 1800)
          } catch {
            toast.error('Copy failed — please copy manually')
          }
        }}
        className="relative z-10 flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
      >
        {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
      </button>
    </div>
  )
}

const fieldClass =
  'w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus-visible:outline-none focus:shadow-[0_0_0_3px_var(--glow)]'

export function Contact() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { status: 'idle' })
  const errors = state.status === 'error' ? state.errors ?? {} : {}

  return (
    <section id="contact" className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-12 px-6 py-20 md:py-28">
      <SectionHeading
        index="06"
        label="Contact"
        title="Let's build something that blinks."
        description="Open to internships, project collaborations and conversations about embedded systems."
      />

      <div className="grid gap-6 md:grid-cols-5">
        <RevealGroup className="flex flex-col gap-3 md:col-span-2">
          <RevealItem>
            <CopyRow icon={Mail} label="Email" value={person.email} href={`mailto:${person.email}`} />
          </RevealItem>
          <RevealItem>
            <CopyRow icon={Phone} label="Phone" value={person.phone} href={`tel:${person.phone.replace(/[^\d+]/g, '')}`} />
          </RevealItem>
          <RevealItem className="flex gap-3 pt-2">
            <Magnetic>
              <a href={person.github} target="_blank" rel="noreferrer" className="glass flex items-center gap-2 rounded-xl px-4 py-3 text-sm hover:text-primary">
                <GithubIcon className="size-4" />
                GitHub
              </a>
            </Magnetic>
            <Magnetic>
              <a href={person.linkedin} target="_blank" rel="noreferrer" className="glass flex items-center gap-2 rounded-xl px-4 py-3 text-sm hover:text-primary">
                <LinkedinIcon className="size-4" />
                LinkedIn
              </a>
            </Magnetic>
          </RevealItem>
        </RevealGroup>

        <RevealGroup className="md:col-span-3">
          <RevealItem className="glass relative overflow-hidden rounded-2xl p-6 md:p-8">
            <AnimatePresence mode="wait">
              {state.status === 'success' ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-80 flex-col items-center justify-center gap-4 text-center"
                  role="status"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }}
                    className="flex size-16 items-center justify-center rounded-full bg-accent/15 text-accent shadow-[0_0_40px_var(--accent)]"
                  >
                    <Check className="size-8" />
                  </motion.span>
                  <p className="text-lg font-semibold">Message sent</p>
                  <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{state.message}</p>
                </motion.div>
              ) : (
                <motion.form key="form" action={action} noValidate className="flex flex-col gap-4" exit={{ opacity: 0 }}>
                  <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-sm font-medium">Name</label>
                      <input id="name" name="name" required minLength={2} maxLength={80} autoComplete="name" placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} className={cn(fieldClass, errors.name && 'border-destructive')} />
                      {errors.name ? <p id="name-err" className="text-xs text-destructive">{errors.name}</p> : null}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-sm font-medium">Email</label>
                      <input id="email" name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@company.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} className={cn(fieldClass, errors.email && 'border-destructive')} />
                      {errors.email ? <p id="email-err" className="text-xs text-destructive">{errors.email}</p> : null}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                    <textarea id="message" name="message" required minLength={10} maxLength={2000} rows={5} placeholder="Tell me about the role or project..." aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} className={cn(fieldClass, 'resize-y', errors.message && 'border-destructive')} />
                    {errors.message ? <p id="message-err" className="text-xs text-destructive">{errors.message}</p> : null}
                  </div>
                  <button
                    type="submit"
                    disabled={pending}
                    className="flex items-center justify-center gap-2 self-start rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_var(--glow)] transition-opacity disabled:opacity-60"
                  >
                    {pending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
                    {pending ? 'Sending...' : 'Send message'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  )
}
