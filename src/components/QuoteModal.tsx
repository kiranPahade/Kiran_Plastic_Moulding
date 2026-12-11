import { useState, useEffect, type FormEvent } from 'react';
import { X, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { SERVICES } from '@/lib/data';

type QuoteModalProps = {
  open: boolean;
  onClose: () => void;
  presetService?: string;
  presetProduct?: string;
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function QuoteModal({ open, onClose, presetService, presetProduct }: QuoteModalProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  useEffect(() => {
    if (open) {
      const serviceLabel = presetProduct
        ? `Enquiry about: ${presetProduct}`
        : presetService
        ? SERVICES.find((s) => s.slug === presetService)?.title || presetService
        : '';
      setForm((prev) => ({
        ...prev,
        service: serviceLabel,
        message: presetProduct ? `I would like more information about ${presetProduct}.` : prev.message,
      }));
      setStatus('idle');
      setErrors({});
    }
  }, [open, presetService, presetProduct]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.email.trim()) {
      e.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email address';
    }
    if (!form.phone.trim()) {
      e.phone = 'Please enter your phone number';
    } else if (!/^[\d\s+\-()]{8,}$/.test(form.phone)) {
      e.phone = 'Please enter a valid phone number';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    try {
      const { error } = await supabase.from('quote_requests').insert({
        name: form.name.trim(),
        company: form.company.trim() || null,
        email: form.email.trim(),
        phone: form.phone.trim(),
        service: form.service || null,
        message: form.message.trim() || null,
      });
      if (error) throw error;
      setStatus('success');
      setForm({ name: '', company: '', email: '', phone: '', service: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div
        className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl animate-scale-in">
        {/* Header */}
        <div className="gradient-navy px-6 py-5 flex items-center justify-between rounded-t-2xl">
          <div>
            <h2 className="font-display font-bold text-white text-xl">Request a Quote</h2>
            <p className="text-navy-300 text-sm mt-1">
              Tell us about your requirements — we'll get back to you.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-navy-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          {status === 'success' ? (
            <div className="text-center py-8 animate-fade-in-up">
              <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-9 h-9 text-green-600" />
              </div>
              <h3 className="font-display font-bold text-navy-900 text-lg mb-2">
                Thank you for your enquiry!
              </h3>
              <p className="text-navy-600 text-sm mb-6">
                We've received your request and will contact you within 1–2 business days.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-lg gradient-orange text-white font-semibold hover:shadow-lg transition-all"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {status === 'error' && (
                <div className="flex items-start gap-3 p-4 rounded-lg bg-red-50 border border-red-200 animate-fade-in">
                  <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700">
                    Something went wrong submitting the form. Please try again, or call us directly at{' '}
                    <a href="tel:+918830016018" className="font-semibold underline">+91 8830016018</a>.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field
                  label="Name *"
                  value={form.name}
                  onChange={(v) => update('name', v)}
                  error={errors.name}
                  placeholder="Your full name"
                />
                <Field
                  label="Company"
                  value={form.company}
                  onChange={(v) => update('company', v)}
                  error={errors.company}
                  placeholder="Company name"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field
                  label="Email *"
                  type="email"
                  value={form.email}
                  onChange={(v) => update('email', v)}
                  error={errors.email}
                  placeholder="you@example.com"
                />
                <Field
                  label="Phone *"
                  type="tel"
                  value={form.phone}
                  onChange={(v) => update('phone', v)}
                  error={errors.phone}
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">
                  Service of Interest
                </label>
                <select
                  value={form.service}
                  onChange={(e) => update('service', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-navy-200 text-navy-800 focus:border-orange-400 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-white"
                >
                  <option value="">Select a service (optional)</option>
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="General Enquiry">General Enquiry</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">
                  Message
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  rows={3}
                  placeholder="Describe your requirements, quantity, material, etc."
                  className="w-full px-4 py-2.5 rounded-lg border border-navy-200 text-navy-800 focus:border-orange-400 focus:ring-2 focus:ring-orange-200 outline-none transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg gradient-orange text-white font-semibold shadow-md hover:shadow-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Enquiry
                  </>
                )}
              </button>
              <p className="text-xs text-navy-400 text-center">
                We respect your privacy. Your details are used only to respond to your enquiry.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
};

function Field({ label, value, onChange, error, placeholder, type = 'text' }: FieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy-700 mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full px-4 py-2.5 rounded-lg border outline-none transition-all ${
          error
            ? 'border-red-400 focus:ring-2 focus:ring-red-200'
            : 'border-navy-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-200'
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
