import { type FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import {
	INITIAL_SUGGESTIONS,
	matchAssistantReply,
	type AssistantAction,
} from '@/data/assistant-knowledge';
import { CONTACT_EMAIL, CONTACT_SERVICE_OPTIONS } from '@/lib/contact-events';
import { HONEYPOT_FIELD } from '@/hooks/use-form-submission';

type ChatMessage = {
	id: string;
	sender: 'assistant' | 'user';
	text: string;
	suggestions?: string[];
	actions?: AssistantAction[];
};

const INITIAL_MESSAGE: ChatMessage = {
	id: 'welcome',
	sender: 'assistant',
	text: 'Hi! I’m the Benova Assistant. Ask about our Oracle EBS R12, Fusion Cloud, data migration, or AWS consulting—or send an enquiry right here.',
	suggestions: INITIAL_SUGGESTIONS,
};

export function ChatAssistant() {
	const reduce = useReducedMotion();
	const [isOpen, setIsOpen] = useState(false);
	const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
	const [input, setInput] = useState('');
	const [showEnquiryForm, setShowEnquiryForm] = useState(false);
	const [enquiryService, setEnquiryService] = useState<string>(CONTACT_SERVICE_OPTIONS[0]);
	const [enquiryStatus, setEnquiryStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
	const [enquiryError, setEnquiryError] = useState('');
	const listRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!isOpen) {
			return;
		}

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setIsOpen(false);
			}
		};

		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [isOpen]);

	useEffect(() => {
		if (listRef.current) {
			listRef.current.scrollTop = listRef.current.scrollHeight;
		}
	}, [messages, showEnquiryForm, enquiryStatus]);

	const appendExchange = (userText: string) => {
		const trimmed = userText.trim();
		if (!trimmed) {
			return;
		}

		const userMessage: ChatMessage = {
			id: `u-${Date.now()}`,
			sender: 'user',
			text: trimmed,
		};

		if (trimmed.toLowerCase() === 'send an enquiry') {
			setMessages((prev) => [
				...prev,
				userMessage,
				{
					id: `a-${Date.now() + 1}`,
					sender: 'assistant',
					text: 'Great — fill in the quick form below and our team will get back to you within 1 business day.',
				},
			]);
			setShowEnquiryForm(true);
			setEnquiryStatus('idle');
			setEnquiryError('');
			return;
		}

		const reply = matchAssistantReply(trimmed);
		setShowEnquiryForm(false);
		setMessages((prev) => [
			...prev,
			userMessage,
			{
				id: `a-${Date.now() + 1}`,
				sender: 'assistant',
				text: reply.text,
				suggestions: reply.suggestions,
				actions: reply.actions,
			},
		]);
	};

	const handleChatSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!input.trim()) {
			return;
		}
		const query = input;
		setInput('');
		appendExchange(query);
	};

	const handleAction = (action: AssistantAction) => {
		if (action.type === 'enquiry') {
			if (action.prefillService) {
				setEnquiryService(action.prefillService);
			}
			setShowEnquiryForm(true);
			setEnquiryStatus('idle');
			setEnquiryError('');
			return;
		}

		setIsOpen(false);
	};

	const handleReset = () => {
		setMessages([INITIAL_MESSAGE]);
		setShowEnquiryForm(false);
		setEnquiryStatus('idle');
		setEnquiryError('');
		setInput('');
	};

	const handleEnquirySubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const form = event.currentTarget;
		const formData = new FormData(form);

		const honeypot = formData.get(HONEYPOT_FIELD);
		if (typeof honeypot === 'string' && honeypot !== '') {
			setEnquiryStatus('success');
			form.reset();
			return;
		}

		setEnquiryStatus('submitting');
		setEnquiryError('');

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: formData.get('name'),
					email: formData.get('email'),
					service: formData.get('service'),
					message: formData.get('message'),
				}),
			});

			const payload = await response.json().catch(() => null) as { error?: string; data?: Record<string, { message?: string }> } | null;

			if (!response.ok) {
				const firstFieldError = payload?.data ? Object.values(payload.data)[0]?.message : undefined;
				setEnquiryError(firstFieldError || payload?.error || `Could not send enquiry. You can also email ${CONTACT_EMAIL}.`);
				setEnquiryStatus('error');
				return;
			}

			setEnquiryStatus('success');
			setShowEnquiryForm(false);
			form.reset();
			setMessages((prev) => [
				...prev,
				{
					id: `a-sent-${Date.now()}`,
					sender: 'assistant',
					text: 'Thank you! Your enquiry has been sent to our consulting team. We typically respond within 1 business day.',
					suggestions: ['Oracle EBS & R12', 'Engagement Models'],
				},
			]);
		} catch {
			setEnquiryError(`Network error. Please try again or email ${CONTACT_EMAIL}.`);
			setEnquiryStatus('error');
		}
	};

	return (
		<div className="chat-assistant">
			<AnimatePresence>
				{isOpen && (
					<motion.section
						className="chat-panel"
						role="dialog"
						aria-label="Benova Tech Corp Guided Assistant"
						initial={reduce ? false : { opacity: 0, y: 16, scale: 0.97 }}
						animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
						exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.97 }}
						transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
					>
						<header className="chat-header">
							<div>
								<span className="eyebrow">
									<span className="status-dot is-live" /> BENOVA ASSISTANT
								</span>
								<small>Guided Oracle &amp; Cloud Q&amp;A</small>
							</div>
							<div className="chat-header-actions">
								<button
									type="button"
									onClick={handleReset}
									aria-label="Reset conversation"
									title="Reset conversation"
								>
									<RotateCcw size={15} />
								</button>
								<button
									type="button"
									onClick={() => setIsOpen(false)}
									aria-label="Close assistant"
									title="Close"
								>
									<X size={17} />
								</button>
							</div>
						</header>

						<div ref={listRef} className="chat-messages">
							{messages.map((msg) => (
								<div key={msg.id} className={`chat-bubble is-${msg.sender}`}>
									<p>{msg.text}</p>
									{msg.actions && msg.actions.length > 0 && (
										<div className="chat-actions">
											{msg.actions.map((action) =>
												action.type === 'section' ? (
													<a
														key={action.label}
														href={action.href}
														className="chat-action-link"
														onClick={() => handleAction(action)}
													>
														{action.label} <ArrowUpRight size={13} />
													</a>
												) : (
													<button
														key={action.label}
														type="button"
														className="chat-action-btn"
														onClick={() => handleAction(action)}
													>
														{action.label} <ArrowUpRight size={13} />
													</button>
												),
											)}
										</div>
									)}
									{msg.suggestions && msg.suggestions.length > 0 && (
										<div className="chat-chips">
											{msg.suggestions.map((chip) => (
												<button
													key={chip}
													type="button"
													className="chat-chip"
													onClick={() => appendExchange(chip)}
												>
													{chip}
												</button>
											))}
										</div>
									)}
								</div>
							))}

							{showEnquiryForm && (
								<form onSubmit={handleEnquirySubmit} className="chat-enquiry-form">
									<input
										name={HONEYPOT_FIELD}
										type="text"
										tabIndex={-1}
										autoComplete="off"
										aria-hidden="true"
										className="sr-only-honeypot"
									/>
									<input name="name" required maxLength={150} placeholder="Your name" aria-label="Your name" />
									<input name="email" type="email" required placeholder="Work email" aria-label="Work email" />
									<select
										name="service"
										required
										aria-label="Area of help"
										value={enquiryService}
										onChange={(event) => setEnquiryService(event.target.value)}
									>
										{CONTACT_SERVICE_OPTIONS.map((option) => (
											<option key={option} value={option}>{option}</option>
										))}
									</select>
									<textarea
										name="message"
										required
										minLength={10}
										maxLength={4000}
										rows={3}
										placeholder="Briefly describe your Oracle or cloud need…"
										aria-label="Project message"
									/>
									{enquiryStatus === 'error' && <p className="chat-form-error">{enquiryError}</p>}
									<div className="chat-enquiry-actions">
										<button type="submit" className="chat-submit-btn" disabled={enquiryStatus === 'submitting'}>
											{enquiryStatus === 'submitting' ? 'Sending…' : 'Send enquiry'}
										</button>
										<button type="button" className="chat-cancel-btn" onClick={() => setShowEnquiryForm(false)}>
											Cancel
										</button>
									</div>
								</form>
							)}

							{enquiryStatus === 'success' && !showEnquiryForm && (
								<div className="chat-sent-badge">
									<CheckCircle2 size={14} /> Enquiry delivered
								</div>
							)}
						</div>

						<form onSubmit={handleChatSubmit} className="chat-input-bar">
							<input
								type="text"
								value={input}
								onChange={(event) => setInput(event.target.value)}
								placeholder="Ask about Oracle, Cloud, AWS…"
								aria-label="Ask Benova Assistant"
							/>
							<button type="submit" aria-label="Send message">
								<Send size={15} />
							</button>
						</form>
					</motion.section>
				)}
			</AnimatePresence>

			<button
				type="button"
				className="chat-launcher"
				aria-label={isOpen ? 'Close Benova Assistant' : 'Open Benova Assistant'}
				aria-expanded={isOpen}
				onClick={() => setIsOpen((prev) => !prev)}
			>
				{isOpen ? <X size={19} /> : <MessageSquare size={19} />}
				<span>{isOpen ? 'Close' : 'Ask Benova'}</span>
			</button>
		</div>
	);
}
