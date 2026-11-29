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
	'Oracle EBS & R12',
	'Fusion Cloud & OIC',
	'Data Migrations',
	'AWS & Automation',
	'Engagement Models',
	'Send an enquiry',
];

const TOPICS: KnowledgeTopic[] = [
	{
		id: 'oracle-ebs',
		keywords: ['oracle', 'ebs', 'r12', '11i', 'oaf', 'adf', 'workflow', 'xml', 'publisher', 'bi', 'bursting', 'ricew', 'cemli', 'hrms', 'irecruitment', 'projects', 'inventory', 'order management', 'sr', 'alert'],
		reply: {
			text: 'Benova Tech Corp brings 14+ years of Oracle Applications technical consulting across Oracle EBS 11i and R12—including HRMS, iRecruitment, Projects, Inventory, Order Management, and Financials touchpoints. We deliver RICEW components, custom OAF/ADF extensions, Oracle Workflow, BI/XML Publisher (including XML bursting and multilingual layouts), SQL/program performance tuning, and Oracle SR follow-up.',
			suggestions: ['11i to R12 & Data Conversions', 'Engagement Models', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'View Oracle EBS details', href: '/#oracle' },
				{ type: 'enquiry', label: 'Enquire about Oracle EBS', prefillService: 'Oracle EBS & Applications' },
			],
		},
	},
	{
		id: 'fusion-cloud',
		keywords: ['fusion', 'hcm', 'otbi', 'oic', 'atp', 'cloud', 'integration cloud', 'autonomous'],
		reply: {
			text: 'We support Oracle Fusion / HCM Cloud reporting and integrations—building custom OTBI queries and reports, mapping R12 data to Cloud structures, and developing OIC outbound integrations that load OTBI XML data cleanly into Autonomous Transaction Processing (ATP).',
			suggestions: ['Data Migrations', 'AWS & Automation', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'View Cloud & AWS details', href: '/#cloud' },
				{ type: 'enquiry', label: 'Enquire about Fusion / Cloud', prefillService: 'Cloud & AWS Engineering' },
			],
		},
	},
	{
		id: 'migrations',
		keywords: ['migration', 'conversion', 'interface', 'inbound', 'outbound', 'api', 'loader', 'sql*loader', 'workday', 'payroll', 'third-party', 'third party', 'data'],
		reply: {
			text: 'We design and build high-volume 11i-to-R12 and R12-to-HCM Cloud conversions alongside scheduled inbound/outbound interfaces (such as automated Workday HR/payroll feeds into Oracle EBS). Our pipelines use PL/SQL validation packages, Open Interfaces, Oracle APIs, and SQL*Loader with staging validation, error logs, and file archiving.',
			suggestions: ['Oracle EBS & R12', 'AWS & Automation', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'View Migration & Interfaces', href: '/#data-integration' },
				{ type: 'enquiry', label: 'Discuss a migration', prefillService: 'Data Migration & Interfaces' },
			],
		},
	},
	{
		id: 'aws-automation',
		keywords: ['aws', 's3', 'lambda', 'ec2', 'iam', 'transfer family', 'sftp', 'ftp', 'shell', 'script', 'java', 'node', 'alexa', 'voice', 'automation', 'audit', 'plsql', 'pl/sql'],
		reply: {
			text: 'Our cloud & automation engineering covers AWS Transfer Family (key-authenticated SFTP), S3 buckets, EC2 instances, IAM roles/policies, Node.js AWS Lambda functions, and Alexa Skill integrations—plus PL/SQL packages, Core Java, Unix shell scripting, plain-FTP-to-SFTP upgrades, and custom post-production migration audit tools.',
			suggestions: ['Fusion Cloud & OIC', 'Engagement Models', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'View Automation details', href: '/#programming-automation' },
				{ type: 'enquiry', label: 'Enquire about AWS / Automation', prefillService: 'Programming & Automation' },
			],
		},
	},
	{
		id: 'engagements',
		keywords: ['engage', 'engagement', 'model', 'support', 'retainer', 'advisory', 'pricing', 'cost', 'quote', 'hire', 'start', 'how', 'process', 'md-70', 'md70', 'utp', 'uat', 'documentation'],
		reply: {
			text: 'You can engage Benova in three ways: (1) Technical Design & Advisory (code analysis, MD-70 specs, tuning), (2) Upgrades, Conversions & Integrations (full build, UTP, UAT, cutover), or (3) Production Support & Enhancements (ongoing fixes, OAF/report enhancements, and Oracle SR handling). We typically respond within 1 business day.',
			suggestions: ['Oracle EBS & R12', 'Security & NDA', 'Send an enquiry'],
			actions: [
				{ type: 'section', label: 'Compare engagement models', href: '/#engagements' },
				{ type: 'enquiry', label: 'Request a discovery call', prefillService: 'Ongoing IT support' },
			],
		},
	},
	{
		id: 'security',
		keywords: ['security', 'nda', 'vpn', 'bastion', 'access', 'private', 'compliance'],
		reply: {
			text: 'We work under mutual NDA, follow least-privilege access inside your VPN or bastion controls, and include full technical/migration documentation (MD-70, MD-120, UTP, and installation guides) with clean audit trails.',
			suggestions: ['Engagement Models', 'Send an enquiry'],
			actions: [{ type: 'section', label: 'Read FAQ', href: '/#faq' }],
		},
	},
];

export function matchAssistantReply(input: string): AssistantReply {
	const normalized = input.trim().toLowerCase();

	if (!normalized) {
		return {
			text: 'Please share a question or pick one of the topics below to explore our Oracle EBS, Fusion Cloud, and AWS capabilities.',
			suggestions: INITIAL_SUGGESTIONS,
		};
	}

	if (/\b(hi|hello|hey|greetings|good morning|good afternoon|good evening)\b/.test(normalized)) {
		return {
			text: 'Hello! Welcome to Benova Tech Corp. I can help you explore our Oracle EBS, Fusion Cloud, data migration, and AWS capabilities—or help you send an enquiry directly to our team.',
			suggestions: INITIAL_SUGGESTIONS,
		};
	}

	if (/\b(contact|email|talk|call|enquiry|inquiry|quote|reach|speak)\b/.test(normalized)) {
		return {
			text: 'You can send an enquiry right here in the chat or reach us directly at info@benovatechcorp.com. We typically reply within 1 business day.',
			suggestions: ['Oracle EBS & R12', 'Engagement Models'],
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
		text: 'We specialize in Oracle EBS R12 (OAF, ADF, Workflow, BI/XML Publisher, PL/SQL), Fusion / HCM Cloud (OTBI, OIC, ATP), high-volume conversions & interfaces, and AWS integrations (Lambda, S3, Transfer Family SFTP, EC2). Would you like to explore one of those areas or send us your project details?',
		suggestions: INITIAL_SUGGESTIONS,
		actions: [{ type: 'enquiry', label: 'Send an enquiry' }],
	};
}
