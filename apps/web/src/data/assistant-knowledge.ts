export type AssistantAction =
	| { type: 'enquiry'; label: string; prefillService?: string }
	| { type: 'section'; label: string; href: string };

export type AssistantReply = {
	text: string;
	suggestions: string[];
	actions?: AssistantAction[];
};

type KnowledgeTopic = {
	id: string;
	keywords: string[];
	reply: AssistantReply;
};

export const INITIAL_SUGGESTIONS = [
	'Oracle EBS & RICEW',
	'Oracle Cloud, OIC & OAC',
	'Azure DevOps & CI/CD',
	'Enterprise Integration & APIs',
	'Engagement & AMS Support',
	'Send an enquiry',
];

const TOPICS: KnowledgeTopic[] = [
	{
		id: 'oracle-ebs',
		keywords: ['oracle', 'ebs', 'r12', '11i', 'ams', 'ricew', 'oaf', 'adf', 'workflow', 'xml', 'publisher', 'bi', 'tuning', 'upgrade', 'enhancement', 'sr'],
		reply: {
			text: 'We deliver full-lifecycle Oracle E-Business Suite (EBS) consulting—covering Production Support & AMS, Custom Development (RICEW), Performance Tuning, 11i-to-R12 Upgrades & Migrations, Technical & Functional Enhancements, and Integration Development.',
			suggestions: ['Oracle Cloud, OIC & OAC', 'Enterprise Integration & APIs', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'View Oracle EBS services', href: '/#oracle' },
				{ type: 'enquiry', label: 'Enquire about Oracle EBS', prefillService: 'Oracle E-Business Suite (EBS)' },
			],
		},
	},
	{
		id: 'oracle-cloud',
		keywords: ['cloud', 'fusion', 'oic', 'oac', 'analytics', 'otbi', 'atp', 'modernization', 'managed'],
		reply: {
			text: 'Our Oracle Cloud Solutions practice covers Oracle Fusion Cloud Implementation, Oracle Integration Cloud (OIC), Oracle Analytics Cloud (OAC), Cloud Migration & Modernization, and Managed Cloud Services.',
			suggestions: ['Azure DevOps & CI/CD', 'Enterprise Integration & APIs', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'View Oracle Cloud Solutions', href: '/#cloud' },
				{ type: 'enquiry', label: 'Enquire about Oracle Cloud', prefillService: 'Oracle Cloud Solutions' },
			],
		},
	},
	{
		id: 'devops',
		keywords: ['devops', 'azure', 'ci/cd', 'cicd', 'pipeline', 'git', 'release', 'test automation', 'automation'],
		reply: {
			text: 'We help enterprise teams modernize delivery through DevOps & Automation: Azure DevOps Implementation, CI/CD Pipeline Setup, Version Control & Git Integration, Release Management, and Test Automation.',
			suggestions: ['Oracle EBS & RICEW', 'Oracle Cloud, OIC & OAC', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'View DevOps & Automation', href: '/#devops-automation' },
				{ type: 'enquiry', label: 'Enquire about Azure DevOps', prefillService: 'DevOps & Automation' },
			],
		},
	},
	{
		id: 'integration',
		keywords: ['integration', 'api', 'rest', 'soap', 'third-party', 'third party', 'migration', 'transformation', 'data', 'workday', 'aws', 'sftp'],
		reply: {
			text: 'Our Enterprise Integration services cover API Development, REST & SOAP Integrations, Third-Party System Integrations, and Data Migration & Transformation—connecting Oracle EBS, Fusion Cloud, and external platforms cleanly.',
			suggestions: ['Oracle Cloud, OIC & OAC', 'Azure DevOps & CI/CD', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'View Enterprise Integration', href: '/#enterprise-integration' },
				{ type: 'enquiry', label: 'Discuss an integration', prefillService: 'Enterprise Integration' },
			],
		},
	},
	{
		id: 'engagements',
		keywords: ['engage', 'engagement', 'model', 'support', 'retainer', 'advisory', 'pricing', 'cost', 'quote', 'hire', 'start', 'how', 'md-70', 'utp', 'uat'],
		reply: {
			text: 'You can engage Benova across three flexible models: (1) Consulting & Advisory, (2) Implementation, Upgrades & Integration, or (3) Production Support & Managed Services (AMS). We typically respond within 1 business day.',
			suggestions: ['Oracle EBS & RICEW', 'Oracle Cloud, OIC & OAC', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'Compare engagement models', href: '/#engagements' },
				{ type: 'enquiry', label: 'Talk to an Expert', prefillService: 'Managed Support & AMS' },
			],
		},
	},
];

export function matchAssistantReply(input: string): AssistantReply {
	const normalized = input.trim().toLowerCase();

	if (!normalized) {
		return {
			text: 'Please ask a question or pick one of the topics below to explore our Oracle EBS, Fusion Cloud, OIC, OAC, and Azure DevOps services.',
			suggestions: INITIAL_SUGGESTIONS,
		};
	}

	if (/\b(hi|hello|hey|greetings|good morning|good afternoon|good evening)\b/.test(normalized)) {
		return {
			text: 'Hello! Welcome to Benova Tech Corp—your trusted Oracle & Cloud transformation partner. How can I help you today?',
			suggestions: INITIAL_SUGGESTIONS,
		};
	}

	if (/\b(contact|email|talk|call|enquiry|inquiry|quote|reach|speak|expert)\b/.test(normalized)) {
		return {
			text: 'You can send an enquiry right here in the chat or email us directly at info@benovatechcorp.com. We typically respond within 1 business day.',
			suggestions: ['Oracle EBS & RICEW', 'Oracle Cloud, OIC & OAC'],
			actions: [
				{ type: 'enquiry', label: 'Open quick enquiry form' },
				{ type: 'section', label: 'Go to Contact section', href: '/#contact' },
			],
		};
	}

	let bestTopic: KnowledgeTopic | null = null;
	let bestScore = 0;

	for (const topic of TOPICS) {
		let score = 0;
		for (const keyword of topic.keywords) {
			if (normalized.includes(keyword)) {
				score += keyword.length > 4 ? 2 : 1;
			}
		}

		if (score > bestScore) {
			bestScore = score;
			bestTopic = topic;
		}
	}

	if (bestTopic && bestScore > 0) {
		return bestTopic.reply;
	}

	return {
		text: 'We specialize in Oracle E-Business Suite (EBS), Oracle Fusion Cloud, Oracle Integration Cloud (OIC), Oracle Analytics Cloud (OAC), Azure DevOps, and Enterprise Integration. Pick a topic below or send us an enquiry.',
		suggestions: INITIAL_SUGGESTIONS,
		actions: [{ type: 'enquiry', label: 'Send an enquiry' }],
	};
}
