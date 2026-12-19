'use server';

export interface EnquiryResult {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
  summary?: {
    name: string;
    development: string;
    dateLabel: string;
    slot: string;
  };
}

function normalizePhone(raw: string): string {
  return raw.replace(/^\s*\+91[\s-]*/, '').replace(/[\s-]/g, '');
}

export async function submitEnquiry(formData: FormData): Promise<EnquiryResult> {
  const name = String(formData.get('name') ?? '').trim();
  const phoneRaw = String(formData.get('phone') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const development = String(formData.get('development') ?? '').trim();
  const slot = String(formData.get('slot') ?? '').trim();
  const dateLabel = String(formData.get('dateLabel') ?? '').trim();
  const consent = formData.get('consent') === 'on';

  const errors: Record<string, string> = {};
  const digits = normalizePhone(phoneRaw);

  if (!name) errors.name = 'Enter your full name';
  if (!/^\d{10}$/.test(digits)) errors.phone = 'Enter a 10-digit mobile number';
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Add the part after @, like example.com';
  }
  if (!development) errors.development = 'Choose a development';
  if (!slot) errors.slot = 'Choose a visit time';
  if (!consent) errors.consent = 'Needed to reply to you';

  if (Object.keys(errors).length > 0) {
    return { ok: false, message: 'Please check the highlighted fields.', errors };
  }

  // TODO: connect CRM or transactional email endpoint here.
  await new Promise((resolve) => setTimeout(resolve, 450));

  return {
    ok: true,
    message: 'Request received',
    summary: {
      name,
      development,
      dateLabel: dateLabel || 'the next available date',
      slot,
    },
  };
}
