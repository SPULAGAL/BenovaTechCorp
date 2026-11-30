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
	'Oracle EBS (R12 & RICEW)',
	'Oracle Fusion Cloud & OIC',
	'Oracle Analytics Cloud (OAC)',
	'Azure DevOps & CI/CD',
	'Enterprise Integrations & Migration',
	'Send an enquiry',
];

const TOPICS: KnowledgeTopic[] = [
	{
		id: 'oracle-ebs',
		keywords: ['oracle', 'ebs', 'r12', '11i', 'ams', 'ricew', 'oaf', 'adf', 'workflow', 'xml', 'publisher', 'tuning', 'production support', 'sr'],
		reply: {
			text: 'Our Oracle E-Business Suite (EBS) practice covers full-lifecycle EBS R12 Development, RICEW Objects, OAF Customizations, Oracle Workflow, XML Publisher Reports, Data Conversions, API & Interface Development, Performance Tuning, and Production Support across Supply Chain, Manufacturing, HRMS, Projects, Procurement, and Financials.',
			suggestions: ['Oracle Fusion Cloud & OIC', 'Enterprise Integrations & Migration', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'View Oracle EBS services', href: '/#oracle' },
				{ type: 'enquiry', label: 'Enquire about Oracle EBS', prefillService: 'Oracle E-Business Suite (EBS)' },
			],
		},
	},
	{
		id: 'fusion-oic',
		keywords: ['fusion', 'oic', 'atp', 'vbcs', 'cloud', 'migration', 'extension', 'rest', 'soap'],
		reply: {
			text: 'Our Oracle Fusion Cloud & OIC practice helps modernize business processes and connect systems across your enterprise—covering Oracle Fusion Applications, Oracle Integration Cloud (OIC), Oracle ATP Database, REST & SOAP Integrations, Application Extensions, and Cloud Migration Services.',
			suggestions: ['Oracle Analytics Cloud (OAC)', 'Azure DevOps & CI/CD', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'View Fusion Cloud & OIC', href: '/#cloud' },
				{ type: 'enquiry', label: 'Enquire about Fusion Cloud & OIC', prefillService: 'Oracle Fusion Cloud & OIC' },
			],
		},
	},
	{
		id: 'oac',
		keywords: ['oac', 'analytics', 'dashboard', 'kpi', 'executive', 'visualization', 'bi', 'business intelligence', 'warehouse', 'warehousing', 'reporting'],
		reply: {
			text: 'Our Oracle Analytics Cloud (OAC) solutions transform enterprise data into insights through OAC Dashboards, Executive Reporting, KPI Monitoring, Data Visualization, Business Intelligence Solutions, and Data Warehousing.',
			suggestions: ['Oracle Fusion Cloud & OIC', 'Enterprise Integrations & Migration', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'View OAC solutions', href: '/#analytics' },
				{ type: 'enquiry', label: 'Enquire about OAC Analytics', prefillService: 'Oracle Analytics Cloud (OAC)' },
			],
		},
	},
	{
		id: 'devops',
		keywords: ['devops', 'azure', 'ci/cd', 'cicd', 'git', 'branch', 'pipeline', 'build', 'release', 'agile', 'automation'],
		reply: {
			text: 'We help enterprise teams modernize delivery with Azure DevOps, Git Repositories, Branch Management, CI/CD Pipelines, Build Automation, Release Automation, and Agile Delivery governance.',
			suggestions: ['Oracle EBS (R12 & RICEW)', 'Oracle Fusion Cloud & OIC', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'View Azure DevOps & CI/CD', href: '/#devops' },
				{ type: 'enquiry', label: 'Enquire about Azure DevOps', prefillService: 'Azure DevOps & CI/CD' },
			],
		},
	},
	{
		id: 'integrations',
		keywords: ['integration', 'data migration', 'conversion', 'etl', 'open interface', 'third-party', 'third party', 'api', 'hr', 'payroll', 'crm'],
		reply: {
			text: 'Our Enterprise Integrations & Data Migration team builds reliable connectivity across HR, Payroll, ERP, CRM, and partner systems using Oracle APIs, Open Interfaces, OIC Integrations, Third-Party Integrations, Data Conversions, and ETL Solutions.',
			suggestions: ['Oracle Fusion Cloud & OIC', 'Azure DevOps & CI/CD', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'View Integrations & Migration', href: '/#integrations' },
				{ type: 'enquiry', label: 'Discuss an integration', prefillService: 'Enterprise Integrations & Data Migration' },
			],
		},
	},
	{
		id: 'engagements',
		keywords: ['engage', 'engagement', 'model', 'managed', 'advisory', 'pricing', 'cost', 'quote', 'hire', 'start', 'support'],
		reply: {
			text: 'Benova offers three flexible engagement models: (1) Technical Consulting & Advisory, (2) Implementation & Project Delivery, and (3) Managed Services & Production Support. We respond within 1 business day.',
			suggestions: ['Oracle EBS (R12 & RICEW)', 'Oracle Fusion Cloud & OIC', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'Compare engagement models', href: '/#engagements' },
				{ type: 'enquiry', label: 'Start a conversation', prefillService: 'Managed Services & Production Support' },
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
			text: 'Hello! Welcome to Benova Tech Corp—Oracle Expertise, Cloud Innovation, and Business Transformation. How can I help you today?',
			suggestions: INITIAL_SUGGESTIONS,
		};
	}

	if (/\b(contact|email|talk|call|enquiry|inquiry|quote|reach|speak|expert)\b/.test(normalized)) {
		return {
			text: 'You can send an enquiry right here in the chat or email us directly at info@benovatechcorp.com. Response Time: Within 1 Business Day.',
			suggestions: ['Oracle EBS (R12 & RICEW)', 'Oracle Fusion Cloud & OIC'],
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
		text: 'We specialize in Oracle E-Business Suite (EBS), Oracle Fusion Cloud & OIC, Oracle Analytics Cloud (OAC), Azure DevOps & CI/CD, and Enterprise Integrations & Data Migration. Pick a topic below or send us an enquiry.',
		suggestions: INITIAL_SUGGESTIONS,
		actions: [{ type: 'enquiry', label: 'Send an enquiry' }],
	};
}
