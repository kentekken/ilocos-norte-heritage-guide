import { CONTACT_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';
import { Resend } from 'resend';

export const prerender = false;

const MAX_BODY_BYTES = 32_768;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HTML_ESCAPE_MAP: Record<string, string> = {
	'&': '&amp;',
	'<': '&lt;',
	'>': '&gt;',
	'"': '&quot;',
	"'": '&#39;',
};

function redirectTo(request: Request, path: '/thanks/' | '/error/'): Response {
	return Response.redirect(new URL(path, request.url), 303);
}

function reject(request: Request, reason: string): Response {
	console.warn(`Contact form rejected: ${reason}.`);
	return redirectTo(request, '/error/');
}

function escapeHtml(value: string): string {
	return value.replace(/[&<>"']/g, (character) => HTML_ESCAPE_MAP[character]);
}

export async function POST({ request }: { request: Request }): Promise<Response> {
	const contentType = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
	if (
		contentType !== 'application/x-www-form-urlencoded' &&
		contentType !== 'multipart/form-data'
	) {
		return reject(request, 'unsupported content type');
	}

	const declaredLength = Number(request.headers.get('content-length'));
	if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
		return reject(request, 'request body exceeds size limit');
	}

	let fields: FormData;
	try {
		fields = await request.formData();
	} catch {
		return reject(request, 'malformed form data');
	}

	let fieldBytes = 0;
	for (const [key, value] of fields.entries()) {
		if (typeof value !== 'string') {
			return reject(request, 'file uploads are not accepted');
		}
		fieldBytes += new TextEncoder().encode(key).byteLength;
		fieldBytes += new TextEncoder().encode(value).byteLength;
		if (fieldBytes > MAX_BODY_BYTES) {
			return reject(request, 'form fields exceed size limit');
		}
	}

	const getTextField = (name: string): string => {
		const value = fields.get(name);
		return typeof value === 'string' ? value.trim() : '';
	};

	if (getTextField('website')) {
		return redirectTo(request, '/thanks/');
	}

	const name = getTextField('name');
	const email = getTextField('email');
	const message = getTextField('message');

	if (
		!name ||
		name.length > 100 ||
		email.length > 254 ||
		!EMAIL_PATTERN.test(email) ||
		message.length === 0 ||
		message.length > 2_000
	) {
		return reject(request, 'invalid form fields');
	}

	if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
		return reject(request, 'missing RESEND_API_KEY or CONTACT_TO_EMAIL');
	}

	const safeName = escapeHtml(name);
	const safeEmail = escapeHtml(email);
	const safeMessage = escapeHtml(message);

	try {
		const resend = new Resend(RESEND_API_KEY);
		const { data, error } = await resend.emails.send({
			from: 'Laoag & Paoay Heritage Guide <onboarding@resend.dev>',
			to: CONTACT_TO_EMAIL,
			replyTo: email,
			subject: 'New Laoag & Paoay guide inquiry',
			text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
			html: `
				<div style="margin:0;background-color:#eee3cf;padding:32px 14px;color:#34251a;font-family:Arial,Helvetica,sans-serif;">
					<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;margin:0 auto;border:1px solid #cdb99a;background-color:#f8f1e5;">
						<tr>
							<td style="padding:28px 32px;background-color:#342219;color:#f4eee3;">
								<p style="margin:0 0 12px;color:#dfb75e;font-size:11px;font-weight:bold;letter-spacing:2px;">LAOAG &amp; PAOAY · ILOCOS NORTE</p>
								<h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:normal;">New guide inquiry</h1>
							</td>
						</tr>
						<tr>
							<td style="padding:28px 32px;">
								<p style="margin:0 0 6px;color:#795b3f;font-size:11px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;">From</p>
								<p style="margin:0 0 5px;font-size:16px;font-weight:bold;">${safeName}</p>
								<p style="margin:0 0 24px;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#7c452c;">${safeEmail}</a></p>
								<p style="margin:0 0 8px;color:#795b3f;font-size:11px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;">Message</p>
								<div style="border-left:3px solid #c39742;padding:4px 0 4px 16px;font-size:15px;line-height:1.7;white-space:pre-wrap;">${safeMessage}</div>
								<p style="margin:26px 0 0;color:#6f5b48;font-size:12px;line-height:1.6;">Reply to this email to respond directly to the sender.</p>
							</td>
						</tr>
					</table>
				</div>
			`,
		});

		if (error) {
			console.error('Resend could not deliver a contact-form message:', error.message);
			return redirectTo(request, '/error/');
		}
		if (!data?.id) {
			console.error('Resend returned no message ID for the contact-form submission.');
			return redirectTo(request, '/error/');
		}
	} catch (error) {
		console.error(
			'Contact email delivery failed:',
			error instanceof Error ? error.message : 'Unknown network error',
		);
		return redirectTo(request, '/error/');
	}

	return redirectTo(request, '/thanks/');
}
