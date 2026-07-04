import { useRef, useState } from 'react';
import { profile } from '../../data/profile';

/**
 * "Transmit message" terminal. No backend needed — on submit it plays a short
 * transmission animation, then hands off to the user's mail client via a
 * prefilled mailto: link. It's a real, labelled, keyboard-friendly <form>.
 */
export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const timer = useRef(null);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setStatus('sent');
      const subject = encodeURIComponent(`Transmission from ${form.name || 'a visitor'}`);
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.name}\nReply-to: ${form.email}`
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    }, 1400);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container-hud">
        <header className="mb-12">
          <p className="eyebrow">// Comms :: Open Channel</p>
          <h2 className="section-title mt-2">Contact</h2>
        </header>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* terminal form */}
          <form
            onSubmit={onSubmit}
            className="hud-panel clip-hud scanlines relative overflow-hidden p-6 sm:p-8 lg:col-span-3"
          >
            {/* terminal top bar */}
            <div className="mb-6 flex items-center gap-2 border-b border-white/10 pb-3 font-mono text-[11px] uppercase tracking-widest text-slate-500">
              <span className="h-2.5 w-2.5 rounded-full bg-hud-danger/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-hud-gold/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-hud-cyan/80" />
              <span className="ml-3">jarvis@stark:~/transmit</span>
            </div>

            <div className="space-y-5">
              <Field label="operator_id" htmlFor="name">
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={onChange}
                  autoComplete="name"
                  placeholder="your name"
                  className="hud-input"
                />
              </Field>
              <Field label="return_frequency" htmlFor="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={onChange}
                  autoComplete="email"
                  placeholder="you@domain.com"
                  className="hud-input"
                />
              </Field>
              <Field label="message_payload" htmlFor="message">
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={onChange}
                  placeholder="type your transmission..."
                  className="hud-input resize-none"
                />
              </Field>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <span
                aria-live="polite"
                className="font-mono text-[11px] uppercase tracking-widest text-hud-cyan/70"
              >
                {status === 'idle' && '● channel ready'}
                {status === 'sending' && '◌ transmitting…'}
                {status === 'sent' && '✓ handed to mail client'}
              </span>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-hud disabled:opacity-60"
              >
                {status === 'sending' ? '◌ Sending' : '▸ Transmit'}
              </button>
            </div>
          </form>

          {/* direct channels */}
          <div className="space-y-4 lg:col-span-2">
            <ChannelLink href={profile.links.email} label="Direct Mail" value={profile.email} icon="✉" />
            <ChannelLink
              href={profile.links.linkedin}
              label="LinkedIn"
              value="in/bhavya-k"
              icon="in"
              external
            />
            <ChannelLink
              href={profile.links.github}
              label="GitHub"
              value="@Bhavya728"
              icon="◇"
              external
            />
            <div className="hud-panel clip-hud p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                coordinates
              </p>
              <p className="mt-2 font-techno text-sm text-slate-300">{profile.location}</p>
              <p className="mt-1 font-mono text-xs text-hud-cyan/70">{profile.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-hud-cyan/70">
        &gt; {label}
      </span>
      {children}
    </label>
  );
}

function ChannelLink({ href, label, value, icon, external }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="hud-panel clip-hud group flex items-center gap-4 p-4 transition-colors hover:border-hud-cyan/60"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded border border-hud-cyan/40 font-mono text-sm text-hud-cyan group-hover:shadow-glow-cyan">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">
          {label}
        </span>
        <span className="block truncate font-techno text-sm text-slate-200 group-hover:text-hud-cyanBright">
          {value}
        </span>
      </span>
      <span className="ml-auto text-hud-cyan/40 transition-transform group-hover:translate-x-1">→</span>
    </a>
  );
}
