import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { creatorData } from '@/lib/creator-data';
import { cn } from '@/lib/utils';
import { useAppPreferences } from './AppProviders';

interface ContactSectionProps {
  selectedPromotionType: string;
  onPromotionTypeChange: (value: string) => void;
}

type FieldErrors = Partial<
  Record<
    | 'nameOrCompany'
    | 'phone'
    | 'email'
    | 'brandName'
    | 'promotionType'
    | 'whatToPromote',
    string
  >
>;

export default function ContactSection({
  selectedPromotionType,
  onPromotionTypeChange,
}: ContactSectionProps) {
  const { language } = useAppPreferences();

  const [nameOrCompany, setNameOrCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [brandName, setBrandName] = useState('');
  const [whatToPromote, setWhatToPromote] = useState('');
  const [releaseDate, setReleaseDate] = useState('');
  const [contactMethod, setContactMethod] = useState('Email');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [hasFormError, setHasFormError] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [requestCopied, setRequestCopied] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);

  useEffect(() => {
    if (!emailCopied) return;
    const t = setTimeout(() => setEmailCopied(false), 2200);
    return () => clearTimeout(t);
  }, [emailCopied]);

  useEffect(() => {
    if (!requestCopied) return;
    const t = setTimeout(() => setRequestCopied(false), 2600);
    return () => clearTimeout(t);
  }, [requestCopied]);

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameOrCompany.trim()) {
      nextErrors.nameOrCompany = creatorData.inquiry.errors.required[language];
    }
    if (!phone.trim()) {
      nextErrors.phone = creatorData.inquiry.errors.required[language];
    }
    if (!email.trim()) {
      nextErrors.email = creatorData.inquiry.errors.required[language];
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = creatorData.inquiry.errors.invalidEmail[language];
    }
    if (!brandName.trim()) {
      nextErrors.brandName = creatorData.inquiry.errors.required[language];
    }
    if (!selectedPromotionType) {
      nextErrors.promotionType =
        creatorData.inquiry.errors.selectPackage[language];
    }
    if (!whatToPromote.trim()) {
      nextErrors.whatToPromote = creatorData.inquiry.errors.required[language];
    }

    return nextErrors;
  };

  const buildRequestText = () => {
    const lines = [
      `Your Name / Company Name: ${nameOrCompany.trim()}`,
      `Phone Number (WhatsApp / Telegram): ${phone.trim()}`,
      `Email Address: ${email.trim()}`,
      `Company / Brand Name: ${brandName.trim()}`,
      `Promotion Type: ${selectedPromotionType}`,
      releaseDate ? `Preferred Release Date: ${releaseDate}` : null,
      `Preferred Contact Method: ${contactMethod}`,
      '',
      'What Do You Want to Promote?:',
      whatToPromote.trim(),
    ].filter((line) => line !== null);

    return lines.join('\n');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(creatorData.brand.email);
      setEmailCopied(true);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleCopyRequest = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setHasFormError(true);
      return;
    }
    setErrors({});
    setHasFormError(false);

    const subject = `Promotion Request — ${selectedPromotionType} (${brandName.trim()})`;
    try {
      await navigator.clipboard.writeText(
        `To: ${creatorData.brand.email}\nSubject: ${subject}\n\n${buildRequestText()}`
      );
      setRequestCopied(true);
    } catch {
      setRequestCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setHasFormError(true);
      setDraftOpened(false);
      return;
    }

    setErrors({});
    setHasFormError(false);

    const subject = encodeURIComponent(
      `Promotion Request — ${selectedPromotionType} (${brandName.trim()})`
    );
    const body = encodeURIComponent(buildRequestText());
    window.location.href = `mailto:${creatorData.brand.email}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };

  const clearError = (field: keyof FieldErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-hairline bg-canvas py-16 transition-colors sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 border-2 border-hairline-strong lg:grid-cols-12">
          {/* Left Column: Bold Deep Navy Editorial Booking Poster */}
          <div className="flex flex-col justify-between bg-navy p-6 text-white sm:p-10 lg:col-span-5 lg:p-12">
            <div>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-2.5 w-2.5 bg-cobalt" />
                <p className="text-sm font-semibold tracking-wide text-[#9db6ff]">
                  {creatorData.inquiry.eyebrow[language]}
                </p>
              </div>
              <h2 className="mt-5 font-display text-[clamp(2.4rem,4.5vw,3.9rem)] font-bold leading-[0.98] tracking-[-0.04em] text-white [text-wrap:balance]">
                {creatorData.inquiry.heading[language]}
              </h2>
              <p className="mt-6 text-lg font-semibold text-white">
                {creatorData.inquiry.leadLine1[language]}
              </p>
              <p className="mt-2 max-w-[40ch] text-base leading-[1.68] text-white/80">
                {creatorData.inquiry.leadLine2[language]}
              </p>

              {/* Direct Channels */}
              <div className="mt-10 divide-y divide-white/20 border-y border-white/20 sm:mt-12">
                <div className="flex flex-wrap items-center justify-between gap-3 py-5 sm:flex-nowrap sm:gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs font-medium text-white/70">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#9db6ff]" aria-hidden="true" />
                      <span>{creatorData.inquiry.directEmailLabel[language]}</span>
                    </div>
                    <a
                      href={`mailto:${creatorData.brand.email}`}
                      className="mt-1 block break-all font-display text-base font-bold text-white transition-colors hover:text-[#9db6ff] sm:truncate sm:text-lg"
                    >
                      {creatorData.brand.email}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 border border-white/30 px-3 text-xs font-semibold text-white transition-colors hover:border-cobalt hover:bg-cobalt"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{creatorData.inquiry.copiedButton[language]}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{creatorData.inquiry.copyButton[language]}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 py-5 sm:flex-nowrap sm:gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs font-medium text-white/70">
                      <MessageCircle
                        className="h-3.5 w-3.5 shrink-0 text-[#9db6ff]"
                        aria-hidden="true"
                      />
                      <span>{creatorData.inquiry.whatsappLabel[language]}</span>
                    </div>
                    <a
                      href={creatorData.brand.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block truncate font-mono text-sm font-medium tabular-nums text-white transition-colors hover:text-[#9db6ff] sm:text-base"
                    >
                      {creatorData.brand.whatsappDisplay}
                    </a>
                  </div>

                  <a
                    href={creatorData.brand.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 border border-white/30 px-3 text-xs font-semibold text-white transition-colors hover:border-cobalt hover:bg-cobalt"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 py-5 sm:flex-nowrap sm:gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs font-medium text-white/70">
                      <Instagram
                        className="h-3.5 w-3.5 shrink-0 text-[#9db6ff]"
                        aria-hidden="true"
                      />
                      <span>Instagram</span>
                    </div>
                    <a
                      href="https://www.instagram.com/loftyharon/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block truncate font-mono text-sm font-medium text-white transition-colors hover:text-[#9db6ff] sm:text-base"
                    >
                      @loftyharon
                    </a>
                  </div>

                  <a
                    href="https://www.instagram.com/loftyharon/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 border border-white/30 px-3 text-xs font-semibold text-white transition-colors hover:border-cobalt hover:bg-cobalt"
                  >
                    <span>DM</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-10 text-xs leading-relaxed text-white/65">
              {creatorData.inquiry.emailFallbackNote[language]}
            </p>
          </div>

          {/* Right Column: Archival Sheet with Exact 8-Field Booking Form */}
          <div className="bg-surface p-6 sm:p-10 lg:col-span-7 lg:p-12">
            <form noValidate onSubmit={handleSubmit}>
              {hasFormError && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-2.5 border border-rose-600/50 bg-rose-500/10 px-4 py-3 text-xs text-rose-700 dark:text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{creatorData.inquiry.errors.formErrorBanner[language]}</span>
                </div>
              )}

              <div className="space-y-5">
                {/* 1. Your Name / Company Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold text-ink"
                  >
                    {creatorData.inquiry.fields.nameOrCompany.label[language]}{' '}
                    <span className="text-cobalt-ink" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={nameOrCompany}
                    aria-invalid={Boolean(errors.nameOrCompany)}
                    onChange={(e) => {
                      setNameOrCompany(e.target.value);
                      clearError('nameOrCompany');
                    }}
                    placeholder={
                      creatorData.inquiry.fields.nameOrCompany.placeholder[language]
                    }
                    className={cn(
                      'mt-2 h-12 w-full border bg-input-bg px-3.5 text-base text-ink sm:h-11 sm:text-sm placeholder:text-ink-muted/70 transition-colors focus:border-cobalt focus:outline-none',
                      errors.nameOrCompany ? 'border-rose-500' : 'border-hairline'
                    )}
                  />
                  {errors.nameOrCompany && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-300">
                      {errors.nameOrCompany}
                    </p>
                  )}
                </div>

                {/* 2. Phone Number (WhatsApp / Telegram) */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-ink"
                  >
                    {creatorData.inquiry.fields.phone.label[language]}{' '}
                    <span className="text-cobalt-ink" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={phone}
                    aria-invalid={Boolean(errors.phone)}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearError('phone');
                    }}
                    placeholder={creatorData.inquiry.fields.phone.placeholder[language]}
                    className={cn(
                      'mt-2 h-12 w-full border bg-input-bg px-3.5 text-base text-ink sm:h-11 sm:text-sm placeholder:text-ink-muted/70 transition-colors focus:border-cobalt focus:outline-none',
                      errors.phone ? 'border-rose-500' : 'border-hairline'
                    )}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-300">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* 3. Email Address */}
                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs font-semibold text-ink"
                  >
                    {creatorData.inquiry.fields.email.label[language]}{' '}
                    <span className="text-cobalt-ink" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    value={email}
                    aria-invalid={Boolean(errors.email)}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError('email');
                    }}
                    placeholder={creatorData.inquiry.fields.email.placeholder[language]}
                    className={cn(
                      'mt-2 h-12 w-full border bg-input-bg px-3.5 text-base text-ink sm:h-11 sm:text-sm placeholder:text-ink-muted/70 transition-colors focus:border-cobalt focus:outline-none',
                      errors.email ? 'border-rose-500' : 'border-hairline'
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* 4. Company / Brand Name */}
                <div>
                  <label
                    htmlFor="booking-brand"
                    className="block text-xs font-semibold text-ink"
                  >
                    {creatorData.inquiry.fields.brandName.label[language]}{' '}
                    <span className="text-cobalt-ink" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="booking-brand"
                    type="text"
                    required
                    value={brandName}
                    aria-invalid={Boolean(errors.brandName)}
                    onChange={(e) => {
                      setBrandName(e.target.value);
                      clearError('brandName');
                    }}
                    placeholder={
                      creatorData.inquiry.fields.brandName.placeholder[language]
                    }
                    className={cn(
                      'mt-2 h-12 w-full border bg-input-bg px-3.5 text-base text-ink sm:h-11 sm:text-sm placeholder:text-ink-muted/70 transition-colors focus:border-cobalt focus:outline-none',
                      errors.brandName ? 'border-rose-500' : 'border-hairline'
                    )}
                  />
                  {errors.brandName && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-300">
                      {errors.brandName}
                    </p>
                  )}
                </div>

                {/* 5. Promotion Type */}
                <div>
                  <label
                    htmlFor="booking-promotion-type"
                    className="block text-xs font-semibold text-ink"
                  >
                    {creatorData.inquiry.fields.promotionType.label[language]}{' '}
                    <span className="text-cobalt-ink" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <select
                    id="booking-promotion-type"
                    required
                    value={selectedPromotionType}
                    aria-invalid={Boolean(errors.promotionType)}
                    onChange={(e) => {
                      onPromotionTypeChange(e.target.value);
                      clearError('promotionType');
                    }}
                    className={cn(
                      'mt-2 h-12 w-full border bg-input-bg px-3.5 text-base text-ink sm:h-11 sm:text-sm transition-colors focus:border-cobalt focus:outline-none',
                      errors.promotionType ? 'border-rose-500' : 'border-hairline'
                    )}
                  >
                    <option value="" className="bg-surface text-ink-muted">
                      {creatorData.inquiry.fields.promotionType.defaultOption[language]}
                    </option>
                    {creatorData.inquiry.fields.promotionType.options.map((opt) => (
                      <option
                        key={opt}
                        value={opt}
                        className="bg-surface text-ink"
                      >
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.promotionType && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-300">
                      {errors.promotionType}
                    </p>
                  )}
                </div>

                {/* 6. What Do You Want to Promote? */}
                <div>
                  <label
                    htmlFor="booking-promote"
                    className="block text-xs font-semibold text-ink"
                  >
                    {creatorData.inquiry.fields.whatToPromote.label[language]}{' '}
                    <span className="text-cobalt-ink" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <textarea
                    id="booking-promote"
                    rows={4}
                    required
                    value={whatToPromote}
                    aria-invalid={Boolean(errors.whatToPromote)}
                    onChange={(e) => {
                      setWhatToPromote(e.target.value);
                      clearError('whatToPromote');
                    }}
                    placeholder={
                      creatorData.inquiry.fields.whatToPromote.placeholder[language]
                    }
                    className={cn(
                      'mt-2 w-full resize-y border bg-input-bg px-3.5 py-3 text-base leading-relaxed text-ink placeholder:text-ink-muted/70 transition-colors focus:border-cobalt focus:outline-none sm:text-sm',
                      errors.whatToPromote ? 'border-rose-500' : 'border-hairline'
                    )}
                  />
                  {errors.whatToPromote && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-300">
                      {errors.whatToPromote}
                    </p>
                  )}
                </div>

                {/* 7. Preferred Release Date (optional) */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-semibold text-ink"
                  >
                    {creatorData.inquiry.fields.releaseDate.label[language]}
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={releaseDate}
                    onChange={(e) => setReleaseDate(e.target.value)}
                    className="mt-2 h-12 w-full border border-hairline bg-input-bg px-3.5 text-base text-ink transition-colors focus:border-cobalt focus:outline-none sm:h-11 sm:text-sm"
                  />
                </div>

                {/* 8. Preferred Contact Method (optional — defaults to Email) */}
                <div>
                  <label
                    htmlFor="booking-contact-method"
                    className="block text-xs font-semibold text-ink"
                  >
                    {creatorData.inquiry.fields.contactMethod.label[language]}
                  </label>
                  <select
                    id="booking-contact-method"
                    value={contactMethod}
                    onChange={(e) => setContactMethod(e.target.value)}
                    className="mt-2 h-12 w-full border border-hairline bg-input-bg px-3.5 text-base text-ink transition-colors focus:border-cobalt focus:outline-none sm:h-11 sm:text-sm"
                  >
                    {creatorData.inquiry.fields.contactMethod.options.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        className="bg-surface text-ink"
                      >
                        {opt.label[language]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="submit"
                  className="inline-flex min-h-[50px] w-full items-center justify-center bg-cobalt px-8 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors duration-200 hover:bg-cobalt-hover sm:w-auto"
                >
                  {creatorData.inquiry.submitButton[language]}
                </button>

                <button
                  type="button"
                  onClick={handleCopyRequest}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 border border-hairline-strong bg-transparent px-5 py-3 text-sm font-semibold text-ink whitespace-nowrap transition-colors hover:border-cobalt hover:text-cobalt-ink sm:w-auto"
                >
                  {requestCopied ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={2} />
                      <span>{creatorData.inquiry.copiedRequestButton[language]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={1.75} />
                      <span>{creatorData.inquiry.copyRequestButton[language]}</span>
                    </>
                  )}
                </button>
              </div>

              {draftOpened && (
                <p
                  role="status"
                  className="mt-5 border border-cobalt bg-cobalt-wash px-4 py-3 text-xs leading-relaxed text-ink"
                >
                  {creatorData.inquiry.emailDraftNotice[language]}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
