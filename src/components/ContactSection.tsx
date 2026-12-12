import {useEffect, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildWhatsappUrl,
  SERVICES,
  SITE_CONFIG,
} from '../config/siteConfig';

const TANK_TYPES = [
  'Plastic / Polymer Overhead Tank',
  'Concrete Overhead Tank',
  'Underground Concrete Sump',
  'Apartment / Society Multi-Tank Setup',
  'Stainless Steel / Commercial Tank',
  'Not Sure — Need Inspection',
];

interface ContactSectionProps {
  preselectedService: string;
}

interface FormValues {
  fullName: string;
  phone: string;
  serviceRequired: string;
  tankType: string;
  preferredDate: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  serviceRequired?: string;
  tankType?: string;
  preferredDate?: string;
}

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ContactSection({preselectedService}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    serviceRequired: preselectedService || SERVICES[0].title,
    tankType: '',
    preferredDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedSummary, setValidatedSummary] = useState<FormValues | null>(
    null,
  );

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({
        ...prev,
        serviceRequired: preselectedService,
      }));
      setValidatedSummary(null);
    }
  }, [preselectedService]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.fullName.trim();
    const cleanedPhone = form.phone.replace(/[\s\-()]/g, '');

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    if (!/^(?:\+?91)?[6-9]\d{9}$/.test(cleanedPhone)) {
      nextErrors.phone =
        'Please enter a valid 10-digit Indian mobile number (e.g. 98765 43210).';
    }

    if (!form.serviceRequired) {
      nextErrors.serviceRequired = 'Please select the service you need.';
    }

    if (!form.tankType) {
      nextErrors.tankType = 'Please select your water tank type.';
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    } else if (form.preferredDate < getTodayIso()) {
      nextErrors.preferredDate = 'Preferred date cannot be in the past.';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
    if (validatedSummary) {
      setValidatedSummary(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setValidatedSummary({...values});
    } else {
      setValidatedSummary(null);
    }
  };

  const handleReset = () => {
    setValues({
      fullName: '',
      phone: '',
      serviceRequired: SERVICES[0].title,
      tankType: '',
      preferredDate: '',
      message: '',
    });
    setErrors({});
    setValidatedSummary(null);
  };

  const buildFormWhatsappUrl = (summary: FormValues) => {
    const lines = [
      SITE_CONFIG.defaultWhatsappMessage,
      '',
      `Name: ${summary.fullName.trim()}`,
      `Phone: ${summary.phone.trim()}`,
      `Service: ${summary.serviceRequired}`,
      `Tank Type: ${summary.tankType}`,
      `Preferred Date: ${summary.preferredDate}`,
    ];
    if (summary.message.trim()) {
      lines.push(`Details: ${summary.message.trim()}`);
    }
    return buildWhatsappUrl(lines.join('\n'));
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-medium text-[#16A6B6] mb-2">
            Contact &amp; Booking
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#12304A] [text-wrap:balance]">
            Need Your Water Tank Cleaned?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#263746]">
            Reach out directly via WhatsApp or phone, or prepare your enquiry
            details below to message us with your tank type and preferred date.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Details & WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F6F9FB] border border-slate-200 rounded-xl p-6 sm:p-7 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#12304A] mb-1">
                  Direct Enquiry Channels
                </h3>
                <p className="text-xs text-[#263746]/75">
                  {SITE_CONFIG.isDemoNotice}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-[#16A6B6] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#263746]/75">
                      Phone (Demo Number)
                    </p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="text-base font-semibold text-[#12304A] hover:text-[#16A6B6] transition-colors tabular-nums"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="w-5 h-5 text-[#16A6B6] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#263746]/75">
                      Email (Demo Email)
                    </p>
                    <a
                      href={SITE_CONFIG.emailHref}
                      className="text-base font-semibold text-[#12304A] hover:text-[#16A6B6] transition-colors break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#16A6B6] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#263746]/75">
                      Service Area
                    </p>
                    <p className="text-base font-semibold text-[#12304A]">
                      {SITE_CONFIG.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 text-[#16A6B6] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#263746]/75">
                      Working Hours
                    </p>
                    <p className="text-base font-semibold text-[#12304A]">
                      {SITE_CONFIG.workingHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 space-y-2.5">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 text-sm font-semibold text-white bg-[#12304A] hover:bg-[#193F61] rounded-lg transition-colors duration-150 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A6B6] focus-visible:ring-offset-2"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Now ({SITE_CONFIG.phoneDisplay})</span>
                </a>
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 text-sm font-semibold text-white bg-[#16A6B6] hover:bg-[#128F9D] rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12304A] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <p className="pt-0.5 text-xs text-[#263746]/80 leading-relaxed">
                  Call directly or open WhatsApp with a pre-filled enquiry
                  message to our demo number ({SITE_CONFIG.phoneDisplay}).
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Demo Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <div className="mb-6 pb-4 border-b border-slate-200 flex items-start gap-3">
                <Info
                  className="w-5 h-5 text-[#16A6B6] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-[#263746] leading-relaxed">
                  <strong className="font-semibold text-[#12304A]">
                    Demonstration Form:
                  </strong>{' '}
                  This website does not connect to a backend server or store your
                  submission. Submitting validates your details and prepares a
                  WhatsApp enquiry you can send immediately.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-semibold text-[#12304A] mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={values.fullName}
                      onChange={(e) =>
                        handleFieldChange('fullName', e.target.value)
                      }
                      placeholder="e.g. Rajesh Verma"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'enquiry-name-error' : undefined
                      }
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#12304A] bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16A6B6] ${
                        errors.fullName ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="enquiry-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-semibold text-[#12304A] mb-1.5"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      inputMode="tel"
                      value={values.phone}
                      onChange={(e) =>
                        handleFieldChange('phone', e.target.value)
                      }
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? 'enquiry-phone-error' : undefined
                      }
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#12304A] bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16A6B6] ${
                        errors.phone ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="enquiry-phone-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Service Required */}
                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-sm font-semibold text-[#12304A] mb-1.5"
                    >
                      Service Required <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="enquiry-service"
                      value={values.serviceRequired}
                      onChange={(e) =>
                        handleFieldChange('serviceRequired', e.target.value)
                      }
                      aria-invalid={Boolean(errors.serviceRequired)}
                      aria-describedby={
                        errors.serviceRequired
                          ? 'enquiry-service-error'
                          : undefined
                      }
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#12304A] bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16A6B6] ${
                        errors.serviceRequired
                          ? 'border-red-500'
                          : 'border-slate-300'
                      }`}
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                    {errors.serviceRequired && (
                      <p
                        id="enquiry-service-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.serviceRequired}</span>
                      </p>
                    )}
                  </div>

                  {/* Tank Type */}
                  <div>
                    <label
                      htmlFor="enquiry-tank-type"
                      className="block text-sm font-semibold text-[#12304A] mb-1.5"
                    >
                      Tank Type <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="enquiry-tank-type"
                      value={values.tankType}
                      onChange={(e) =>
                        handleFieldChange('tankType', e.target.value)
                      }
                      aria-invalid={Boolean(errors.tankType)}
                      aria-describedby={
                        errors.tankType
                          ? 'enquiry-tank-type-error'
                          : undefined
                      }
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#12304A] bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16A6B6] ${
                        errors.tankType ? 'border-red-500' : 'border-slate-300'
                      }`}
                    >
                      <option value="">Select tank type</option>
                      {TANK_TYPES.map((tank) => (
                        <option key={tank} value={tank}>
                          {tank}
                        </option>
                      ))}
                    </select>
                    {errors.tankType && (
                      <p
                        id="enquiry-tank-type-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.tankType}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="enquiry-date"
                    className="block text-sm font-semibold text-[#12304A] mb-1.5"
                  >
                    Preferred Date <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-date"
                    type="date"
                    min={getTodayIso()}
                    value={values.preferredDate}
                    onChange={(e) =>
                      handleFieldChange('preferredDate', e.target.value)
                    }
                    aria-invalid={Boolean(errors.preferredDate)}
                    aria-describedby={
                      errors.preferredDate ? 'enquiry-date-error' : undefined
                    }
                    className={`w-full sm:max-w-xs min-h-[44px] px-3.5 py-2.5 text-sm text-[#12304A] bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16A6B6] ${
                      errors.preferredDate
                        ? 'border-red-500'
                        : 'border-slate-300'
                    }`}
                  />
                  {errors.preferredDate && (
                    <p
                      id="enquiry-date-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.preferredDate}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-semibold text-[#12304A] mb-1.5"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    value={values.message}
                    onChange={(e) =>
                      handleFieldChange('message', e.target.value)
                    }
                    placeholder="Share tank capacity (e.g. 1,000 L), locality in Lucknow, or access details..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#12304A] bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16A6B6]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#12304A] hover:bg-[#193F61] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A6B6] focus-visible:ring-offset-2"
                  >
                    Prepare Enquiry for WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#263746] hover:text-[#12304A] hover:bg-[#F6F9FB] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Clear Form
                  </button>
                </div>
              </form>

              {/* Validated Demo Preview & Working WhatsApp Handoff */}
              {validatedSummary && (
                <div
                  role="status"
                  className="mt-6 p-5 bg-[#F6F9FB] border border-[#16A6B6]/40 rounded-xl space-y-4"
                >
                  <div>
                    <h4 className="text-base font-bold text-[#12304A]">
                      Demo Enquiry Prepared (Not Sent to a Server)
                    </h4>
                    <p className="mt-1 text-sm text-[#263746] leading-relaxed">
                      Because this is a demonstration website with no backend
                      database, no booking has been submitted online yet. Use
                      WhatsApp below to send your validated details directly.
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm border-t border-slate-200 pt-3">
                    <div>
                      <dt className="text-[#263746]/70">Name</dt>
                      <dd className="font-semibold text-[#12304A]">
                        {validatedSummary.fullName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#263746]/70">Phone</dt>
                      <dd className="font-semibold text-[#12304A] tabular-nums">
                        {validatedSummary.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#263746]/70">Service</dt>
                      <dd className="font-semibold text-[#12304A]">
                        {validatedSummary.serviceRequired}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#263746]/70">Tank Type</dt>
                      <dd className="font-semibold text-[#12304A]">
                        {validatedSummary.tankType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#263746]/70">Preferred Date</dt>
                      <dd className="font-semibold text-[#12304A] tabular-nums">
                        {validatedSummary.preferredDate}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-2">
                    <a
                      href={buildFormWhatsappUrl(validatedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#16A6B6] hover:bg-[#128F9D] rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Send These Details on WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
