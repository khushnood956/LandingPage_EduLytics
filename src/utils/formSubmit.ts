export interface FormSubmissionResult {
  success: boolean;
  message: string;
}

const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'f1b6d7a6-00e6-4c71-88bc-be0eedb2abd3';

export async function submitWebsiteForm(
  payload: Record<string, any>,
  source: 'demo_request' | 'contact_us'
): Promise<FormSubmissionResult> {
  const isDemo = source === 'demo_request';

  const defaultSubject = isDemo
    ? `New Demo Request: ${payload.school_name || 'School'} (${payload.contact_person || 'Lead'})`
    : `New Contact Inquiry: ${payload.subject || payload.name || 'General Inquiry'}`;

  const requestBody = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: defaultSubject,
    from_name: 'EduLatics Platform',
    source_form: isDemo ? 'Book a Demo' : 'Contact Us',
    submitted_at: new Date().toLocaleString(),
    ...payload,
  };

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    const data = await response.json();

    if (data.success) {
      return {
        success: true,
        message: isDemo
          ? 'Thank you! Your demo request has been received. Our team will reach out within 24 hours to schedule your walkthrough.'
          : 'Thank you for reaching out! Your message has been received and our team will get back to you shortly.',
      };
    } else {
      console.warn('Web3Forms returned an error:', data);
      return {
        success: false,
        message: data.message || 'Submission failed. Please try again or email us directly at hello@edulatics.com.',
      };
    }
  } catch (error) {
    console.error('Network error during form submission:', error);
    return {
      success: false,
      message: 'Could not connect to the form server. Please check your internet connection or email us at hello@edulatics.com.',
    };
  }
}
