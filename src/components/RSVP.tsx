import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2, Heart } from 'lucide-react';
import { weddingConfig } from '@/weddingConfig';
import { supabase } from '@/lib/supabase';
import { FloralDivider, FloralCorner } from '@/components/FloralOrnaments';
import { useReducedMotion } from '@/lib/useReducedMotion';

type FormState = {
  guest_name: string;
  phone: string;
  attending: 'yes' | 'no' | 'maybe' | '';
  guest_count: number;
  message: string;
};

const initialState: FormState = {
  guest_name: '',
  phone: '',
  attending: '',
  guest_count: 1,
  message: '',
};

export function RSVP() {
  const reduced = useReducedMotion();
  const { rsvp } = weddingConfig;
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.guest_name.trim() || !form.attending) return;

    setStatus('submitting');
    setErrorMsg('');

    const { error } = await supabase.from('rsvp_submissions').insert({
      guest_name: form.guest_name.trim(),
      phone: form.phone.trim() || null,
      attending: form.attending,
      guest_count: form.attending === 'yes' ? form.guest_count : 1,
      message: form.message.trim() || null,
    });

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again.');
    } else {
      setStatus('success');
    }
  };

  return (
    <section
      id="rsvp"
      className="relative py-24 md:py-32 px-6 overflow-hidden text-ivory"
      style={{
        background: 'linear-gradient(180deg, #672F3B 0%, #4E2230 60%, #3A1A25 100%)',
      }}
    >
      <FloralCorner className="absolute top-8 left-8 w-28 md:w-40 text-gold/20" />
      <FloralCorner className="absolute bottom-8 right-8 w-28 md:w-40 text-gold/20 -scale-100" />

      <div className="max-w-xl mx-auto relative z-10">
        {/* header */}
        <div className="text-center mb-12">
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-gold-300 mb-4">
            Kindly Respond
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-ivory mb-3">
            {rsvp.title}
          </h2>
          <p className="font-script text-2xl text-rose-200 mb-4">
            {rsvp.subtitle}
          </p>
          <FloralDivider className="w-64 mx-auto text-gold/40" />
        </div>

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <motion.div
                className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold/20 flex items-center justify-center"
                initial={reduced ? {} : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              >
                <Check className="w-10 h-10 text-gold-300" />
              </motion.div>
              <p className="font-display text-2xl text-ivory mb-3">
                {rsvp.successMessage}
              </p>
              <p className="font-script text-3xl text-rose-200 flex items-center justify-center gap-2">
                <Heart className="w-5 h-5 fill-rose-200/50" />
                {weddingConfig.bride.name} &amp; {weddingConfig.groom.name}
                <Heart className="w-5 h-5 fill-rose-200/50" />
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="space-y-6"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* name */}
              <Field label="Full Name">
                <input
                  type="text"
                  required
                  value={form.guest_name}
                  onChange={(e) => update('guest_name', e.target.value)}
                  className="rsvp-input"
                  placeholder="Your name"
                />
              </Field>

              {/* phone */}
              <Field label="Phone Number">
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className="rsvp-input"
                  placeholder="+91 98765 43210"
                />
              </Field>

              {/* attending */}
              <Field label="Will you attend?">
                <div className="grid grid-cols-3 gap-3">
                  {(['yes', 'maybe', 'no'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => update('attending', opt)}
                      className={`rsvp-choice ${form.attending === opt ? 'rsvp-choice-active' : ''}`}
                    >
                      {opt === 'yes' ? 'Joyfully' : opt === 'maybe' ? 'Perhaps' : 'Regretfully'}
                    </button>
                  ))}
                </div>
              </Field>

              {/* guest count */}
              {form.attending === 'yes' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <Field label="Number of Guests">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => update('guest_count', Math.max(1, form.guest_count - 1))}
                        className="rsvp-stepper"
                        aria-label="Decrease guest count"
                      >
                        −
                      </button>
                      <span className="font-display text-3xl text-ivory tabular-nums w-12 text-center">
                        {form.guest_count}
                      </span>
                      <button
                        type="button"
                        onClick={() => update('guest_count', Math.min(rsvp.maxGuests, form.guest_count + 1))}
                        className="rsvp-stepper"
                        aria-label="Increase guest count"
                      >
                        +
                      </button>
                      <span className="font-sans text-xs text-ivory/50 ml-2">
                        (max {rsvp.maxGuests})
                      </span>
                    </div>
                  </Field>
                </motion.div>
              )}

              {/* message */}
              <Field label="Personal Message">
                <textarea
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  rows={3}
                  className="rsvp-input resize-none"
                  placeholder="Send your blessings or a note to the couple..."
                />
              </Field>

              {/* error */}
              {status === 'error' && (
                <p className="text-rose-200 text-sm text-center font-sans">{errorMsg}</p>
              )}

              {/* submit */}
              <button
                type="submit"
                disabled={status === 'submitting' || !form.guest_name.trim() || !form.attending}
                className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send Your Reply'
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .rsvp-input {
          width: 100%;
          background: rgba(255, 249, 240, 0.08);
          border: 1px solid rgba(198, 163, 107, 0.3);
          border-radius: 0.5rem;
          padding: 0.875rem 1rem;
          color: #FFF9F0;
          font-family: 'Poppins', sans-serif;
          font-size: 0.95rem;
          transition: all 0.3s ease;
        }
        .rsvp-input::placeholder { color: rgba(255, 249, 240, 0.35); }
        .rsvp-input:focus {
          outline: none;
          border-color: rgba(198, 163, 107, 0.7);
          background: rgba(255, 249, 240, 0.12);
        }
        .rsvp-choice {
          padding: 0.75rem 0.5rem;
          border-radius: 0.5rem;
          border: 1px solid rgba(198, 163, 107, 0.3);
          background: rgba(255, 249, 240, 0.05);
          color: rgba(255, 249, 240, 0.7);
          font-family: 'Poppins', sans-serif;
          font-size: 0.8rem;
          letter-spacing: 0.1em;
          transition: all 0.3s ease;
        }
        .rsvp-choice-active {
          border-color: #C6A36B;
          background: rgba(198, 163, 107, 0.2);
          color: #FFF9F0;
        }
        .rsvp-stepper {
          width: 44px; height: 44px;
          border-radius: 50%;
          border: 1px solid rgba(198, 163, 107, 0.4);
          background: rgba(198, 163, 107, 0.1);
          color: #C6A36B;
          font-size: 1.5rem;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.3s ease;
        }
        .rsvp-stepper:hover {
          background: rgba(198, 163, 107, 0.25);
        }
      `}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block font-sans text-xs tracking-[0.25em] uppercase text-gold-300 mb-2">
        {label}
      </label>
      {children}
    </div>
  );
}
