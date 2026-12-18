'use server'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<'name' | 'email' | 'message', string>>
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: bots fill hidden fields, humans don't.
  if (String(formData.get('company') ?? '').trim()) return { status: 'success' }

  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  const errors: ContactState['errors'] = {}
  if (name.length < 2 || name.length > 80) errors.name = 'Please enter your name (2–80 characters).'
  if (!EMAIL_RE.test(email) || email.length > 120) errors.email = 'Please enter a valid email address.'
  if (message.length < 10 || message.length > 2000) errors.message = 'Message should be 10–2000 characters.'
  if (Object.keys(errors).length) return { status: 'error', errors, message: 'Please fix the highlighted fields.' }

  // TODO: connect an email provider (e.g. Resend) to deliver to ellurungr@gmail.com.
  console.log('[contact] message received', { name, email, length: message.length })

  return { status: 'success', message: `Thanks ${name.split(' ')[0]}, your message is on its way.` }
}
