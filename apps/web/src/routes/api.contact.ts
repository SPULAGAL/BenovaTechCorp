import nodemailer from 'nodemailer';
import { z } from 'zod';
import { apiError, json, readJsonBody, withApi } from '@/lib/api.server';
import logger from '@/lib/logger.server';
import { clientIdentifier, createRateLimiter } from '@/lib/rate-limit.server';

const contactLimiter = createRateLimiter({ maxRequests: 5, windowSeconds: 15 * 60 });

const enquirySchema = z.object({
	name: z.string().trim().min(1, 'Please enter your name.').max(150, 'Name must be 150 characters or fewer.'),
	email: z.string().trim().email('Please enter a valid email address.').max(254, 'Email is too long.'),
	service: z.string().trim().min(1, 'Please select an area of help.').max(100, 'Selection is too long.'),
	message: z
		.string()
		.trim()
		.min(10, 'Please share at least 10 characters about your project.')
		.max(4000, 'Message must be 4000 characters or fewer.'),
	company_website: z.string().optional(),
});

const escapeHtml = (value: string): string =>
	value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');

const getSmtpConfig = () => {
	const host = process.env.SMTP_HOST?.trim();
	const port = Number(process.env.SMTP_PORT || 465);
	const user = process.env.SMTP_USER?.trim();
	const pass = process.env.SMTP_PASS;
	const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465;
	const to = process.env.CONTACT_TO_EMAIL?.trim() || user;
	const from = process.env.CONTACT_FROM_EMAIL?.trim() || user;

	if (!host || !user || !pass || !to || !from) {
		return null;
	}

	return { host, port, secure, user, pass, to, from };
};

export const action = withApi(async ({ request }) => {
	if (request.method.toUpperCase() !== 'POST') {
		return apiError(405, 'Method not allowed');
	}

	const allowed = await contactLimiter(clientIdentifier(request));
	if (!allowed) {
		return apiError(429, 'Too many attempts. Please wait a few minutes and try again.');
	}

	const rawBody = await readJsonBody<Record<string, unknown>>(request);
	if (typeof rawBody.company_website === 'string' && rawBody.company_website !== '') {
		return json({ ok: true });
	}

	const parsed = enquirySchema.safeParse(rawBody);
	if (!parsed.success) {
		const data: Record<string, { message: string }> = {};
		for (const issue of parsed.error.issues) {
			const field = String(issue.path[0] ?? 'form');
			if (!data[field]) {
				data[field] = { message: issue.message };
			}
		}

		return json({ error: 'Please check the highlighted fields.', data }, { status: 400 });
	}

	const smtp = getSmtpConfig();
	if (!smtp) {
		logger.error('Contact form submission failed: SMTP environment variables are not configured.');
		return apiError(503, 'Contact service is not configured yet.');
	}

	const { name, email, service, message } = parsed.data;
	const transporter = nodemailer.createTransport({
		host: smtp.host,
		port: smtp.port,
		secure: smtp.secure,
		auth: { user: smtp.user, pass: smtp.pass },
	});

	await transporter.sendMail({
		from: `"Benova Tech Corp Website" <${smtp.from}>`,
		to: smtp.to,
		replyTo: email,
		subject: `[Benova Tech Corp] New Enquiry: ${service} — ${name}`,
		text: [
			'New website enquiry received:',
			'',
			`Name: ${name}`,
			`Email: ${email}`,
			`Area: ${service}`,
			'',
			'Message:',
			message,
		].join('\n'),
		html: [
			'<h2>New website enquiry</h2>',
			`<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
			`<p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
			`<p><strong>Area:</strong> ${escapeHtml(service)}</p>`,
			'<p><strong>Message:</strong></p>',
			`<p>${escapeHtml(message).replaceAll('\n', '<br />')}</p>`,
		].join('\n'),
	});

	return json({ ok: true });
});
