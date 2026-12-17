import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

interface FormValues {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get('konu') ?? '';

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    company: '',
    subject: initialSubject,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormValues | null>(
    null
  );
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    const subjectParam = searchParams.get('konu');
    if (subjectParam) {
      setValues((prev) => ({ ...prev, subject: subjectParam }));
      setSubmittedRecord(null);
    }
  }, [searchParams]);

  function validate(form: FormValues): FormErrors {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Lütfen adınızı ve soyadınızı girin.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Lütfen geçerli bir e-posta adresi girin.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Lütfen mesajınızın konusunu belirtin.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Lütfen en az 10 karakterlik bir mesaj yazın.';
    }
    return nextErrors;
  }

  function handleChange(field: keyof FormValues, nextValue: string) {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedRecord({
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
    setValues({
      name: '',
      email: '',
      company: '',
      subject: '',
      message: '',
    });
    setErrors({});
  }

  async function handleCopy(key: 'email' | 'phone', text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-sm font-semibold text-gold-700">Bize Ulaşın</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
            İletişim
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Sorularınız, proje değerlendirme talepleriniz ve kurumsal iş birliği
            fırsatları için ekibimizle doğrudan iletişime geçebilirsiniz.
          </p>
        </div>
      </section>

      {/* Contact Layout */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Contact Information Panel */}
            <aside className="rounded-lg bg-navy-900 p-8 text-white lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-white">
                İletişim Bilgileri
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Taleplerinize iş günlerinde en geç 24 saat içinde dönüş
                sağlıyoruz.
              </p>

              <dl className="mt-8 space-y-6 border-t border-white/15 pt-7 text-sm">
                <div>
                  <dt className="text-xs font-medium text-gold-400">E-posta</dt>
                  <dd className="mt-1.5 flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="font-medium text-white transition-colors hover:text-gold-300"
                    >
                      {CONTACT_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', CONTACT_INFO.email)}
                      className="inline-flex shrink-0 items-center gap-1 rounded border border-white/15 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-gold-400 hover:text-gold-300"
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kopyalandı</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kopyala</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-gold-400">Telefon</dt>
                  <dd className="mt-1.5 flex items-center justify-between gap-3">
                    <a
                      href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                      className="font-medium tabular-nums text-white transition-colors hover:text-gold-300"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', CONTACT_INFO.phone)}
                      className="inline-flex shrink-0 items-center gap-1 rounded border border-white/15 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-gold-400 hover:text-gold-300"
                    >
                      {copiedKey === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kopyalandı</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kopyala</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-gold-400">
                    Merkez Ofis
                  </dt>
                  <dd className="mt-1.5 text-slate-200">
                    {CONTACT_INFO.address}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-gold-400">
                    Çalışma Saatleri
                  </dt>
                  <dd className="mt-1.5 text-slate-200">
                    {CONTACT_INFO.hours}
                  </dd>
                </div>
              </dl>
            </aside>

            {/* Contact Form Panel */}
            <div className="rounded-lg border border-line bg-surface p-8 lg:col-span-7">
              {submittedRecord ? (
                <div role="status" aria-live="polite" className="py-4">
                  <div className="flex items-center gap-3 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h2 className="font-display text-2xl font-bold text-ink">
                      Mesajınız Alındı
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    Teşekkür ederiz, {submittedRecord.name}. Talebiniz ilgili
                    danışmanlık ekibimize iletildi; en kısa sürede{' '}
                    <span className="font-medium text-ink">
                      {submittedRecord.email}
                    </span>{' '}
                    adresi üzerinden sizinle iletişime geçeceğiz.
                  </p>

                  <div className="mt-6 rounded-md border border-line bg-canvas p-5 text-sm">
                    <p className="text-xs font-semibold text-ink-muted">
                      Gönderilen Talep Özeti
                    </p>
                    <p className="mt-2 font-semibold text-ink">
                      Konu: {submittedRecord.subject}
                    </p>
                    {submittedRecord.company && (
                      <p className="mt-1 text-xs text-ink-muted">
                        Kurum: {submittedRecord.company}
                      </p>
                    )}
                    <p className="mt-2 text-ink-muted">
                      {submittedRecord.message}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="mt-6 inline-flex items-center gap-2 rounded-md bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                  >
                    Yeni Mesaj Gönder
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink">
                      Mesaj Gönderin
                    </h2>
                    <p className="mt-1 text-sm text-ink-muted">
                      Projeniz veya danışmanlık ihtiyacınız hakkında kısa bilgi
                      paylaşın.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-ink"
                      >
                        Adınız Soyadınız *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Örn. Ayşe Yılmaz"
                        aria-invalid={Boolean(errors.name)}
                        className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors ${
                          errors.name
                            ? 'border-red-600'
                            : 'border-line focus:border-gold-500'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-ink"
                      >
                        E-posta Adresiniz *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="ornek@sirket.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors ${
                          errors.email
                            ? 'border-red-600'
                            : 'border-line focus:border-gold-500'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold text-ink"
                      >
                        Şirket / Kurum (Opsiyonel)
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        autoComplete="organization"
                        value={values.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        placeholder="Şirketinizin adı"
                        className="mt-1.5 w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-gold-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold text-ink"
                      >
                        Konu *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={values.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        placeholder="Örn. Kurumsal Yönetim Danışmanlığı"
                        aria-invalid={Boolean(errors.subject)}
                        className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors ${
                          errors.subject
                            ? 'border-red-600'
                            : 'border-line focus:border-gold-500'
                        }`}
                      />
                      {errors.subject && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-ink"
                    >
                      Mesajınız *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Proje kapsamınız, hedefleriniz veya sorularınızı yazın..."
                      aria-invalid={Boolean(errors.message)}
                      className={`mt-1.5 w-full resize-y rounded-md border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors ${
                        errors.message
                          ? 'border-red-600'
                          : 'border-line focus:border-gold-500'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors duration-150 hover:bg-gold-400 sm:w-auto"
                  >
                    <span>Mesajı Gönder</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
