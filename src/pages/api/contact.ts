import { CONTACT_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';
import { Resend } from 'resend';

export const prerender = false;

const MAX_BODY_BYTES = 32_768;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function redirectTo(request: Request, path: '/thanks/' | '/error/'): Response {
	return Response.redirect(new URL(path, request.url), 303);
}

export async function POST({ request }: { request: Request }): Promise<Response> {
	const contentType = request.headers.get('content-type')?.split(';')[0].trim();
	if (contentType !== 'application/x-www-form-urlencoded') {
		return redirectTo(request, '/error/');
	}

	const declaredLength = Number(request.headers.get('content-length'));
	if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
		return redirectTo(request, '/error/');
	}

	const origin = request.headers.get('origin');
	if (origin) {
		try {
			if (new URL(origin).origin !== new URL(request.url).origin) {
				return redirectTo(request, '/error/');
			}
		} catch {
			return redirectTo(request, '/error/');
		}
	}

	const body = await request.text();
	if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES) {
		return redirectTo(request, '/error/');
	}

	const fields = new URLSearchParams(body);
	if (fields.get('website')?.trim()) {
		return redirectTo(request, '/thanks/');
	}

	const name = fields.get('name')?.trim() ?? '';
	const email = fields.get('email')?.trim() ?? '';
	const message = fields.get('message')?.trim() ?? '';

	if (
		!name ||
		name.length > 100 ||
		email.length > 254 ||
		!EMAIL_PATTERN.test(email) ||
		message.length === 0 ||
		message.length > 2_000
	) {
		return redirectTo(request, '/error/');
	}

	if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
		console.error('Missing RESEND_API_KEY or CONTACT_TO_EMAIL.');
		return redirectTo(request, '/error/');
	}

	try {
		const resend = new Resend(RESEND_API_KEY);
		const { data, error } = await resend.emails.send({
			from: 'Laoag & Paoay Heritage Guide <onboarding@resend.dev>',
			to: CONTACT_TO_EMAIL,
			replyTo: email,
			subject: 'New Laoag & Paoay guide inquiry',
			text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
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
