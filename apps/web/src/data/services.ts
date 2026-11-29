export type ServiceItem = {
	id: string;
	number: string;
	title: string;
	optionValue: string;
	description: string;
	tags: string[];
	detail: string;
	deliverables: string[];
};

export const services: ServiceItem[] = [
	{
		id: 'oracle',
		number: '01',
		title: 'Oracle EBS & Applications',
		optionValue: 'Oracle EBS & Applications',
		description: 'Full-lifecycle R12 implementations, upgrades, RICEW development, and dependable production support across core Oracle modules.',
		tags: ['Oracle EBS R12', 'OAF & ADF', 'Oracle Workflow', 'BI / XML Publisher'],
		detail: 'End-to-end technical delivery from MD-70 design and unit testing (UTP) through UAT, migration, and Oracle SR resolution across HRMS, Projects, Inventory, Order Management, and Financials touchpoints.',
		deliverables: [
			'Custom OAF and ADF components, personalizations, extensions, and Workflow notifications',
			'BI/XML Publisher reports, data templates, XML bursting, and multilingual templates',
			'Production issue resolution, SQL/program performance tuning, and Oracle SR follow-up',
		],
	},
	{
		id: 'cloud',
		number: '02',
		title: 'Cloud & AWS Engineering',
		optionValue: 'Cloud & AWS Engineering',
		description: 'Connect Oracle environments with Oracle Cloud and AWS services using secure, automated cloud architectures.',
		tags: ['OIC & ATP', 'AWS Lambda & S3', 'AWS Transfer Family', 'EC2 & IAM Policies'],
		detail: 'Practical cloud integrations linking enterprise Oracle systems with Oracle Integration Cloud (OIC), Autonomous Transaction Processing (ATP), and AWS infrastructure.',
		deliverables: [
			'HCM Cloud OTBI reporting and OIC outbound integrations loading XML data into ATP',
			'AWS Transfer Family SFTP servers with key-based authentication and S3 event triggers',
			'EC2 provisioning, IAM role and policy configuration, and Node.js AWS Lambda functions',
		],
	},
	{
		id: 'data-integration',
		number: '03',
		title: 'Data Migration & Interfaces',
		optionValue: 'Data Migration & Interfaces',
		description: 'Move high-volume enterprise data cleanly across legacy Oracle instances, cloud applications, and third-party systems.',
		tags: ['11i to R12 & Cloud', 'Inbound / Outbound APIs', 'SQL*Loader & PL/SQL', 'Third-Party Sync'],
		detail: 'Validated extraction, mapping, staging, and import pipelines connecting Oracle EBS and Fusion Cloud with external HR, payroll, and operational platforms.',
		deliverables: [
			'High-volume 11i-to-R12 and R12-to-HCM Cloud data extractions, mappings, and conversions',
			'Inbound and outbound interfaces built with Oracle APIs, open interfaces, and import programs',
			'Staging validation, error logging, and automated file archiving for third-party feeds',
		],
	},
	{
		id: 'programming-automation',
		number: '04',
		title: 'Programming & Automation',
		optionValue: 'Programming & Automation',
		description: 'Replace manual operational bottlenecks and legacy scripts with clean PL/SQL, Java, Node.js, and shell automation.',
		tags: ['SQL & PL/SQL', 'Core Java & Node.js', 'Unix Shell Scripting', 'SFTP & Audit Tooling'],
		detail: 'Maintainable backend code, FTP-to-SFTP security upgrades, and custom internal utilities designed for performance and auditability.',
		deliverables: [
			'Modular PL/SQL packages, procedures, functions, and cursors tuned for speed',
			'Unix shell scripts and secure SFTP pipelines replacing legacy plain-FTP transfers',
			'Custom utilities such as post-production migration tracking and CSV audit reporting',
		],
	},
	{
		id: 'emerging-technologies',
		number: '05',
		title: 'Emerging & Custom Solutions',
		optionValue: 'Emerging & Custom Solutions',
		description: 'Extend enterprise operational data into modern interfaces—from serverless APIs to voice-enabled workflows.',
		tags: ['Alexa & Voice Skills', 'Serverless Integrations', 'Modernization', 'Cross-Stack Delivery'],
		detail: 'Pragmatic modernization that exposes real-time enterprise data—such as product order status and automated alerts—through modern cloud-native channels.',
		deliverables: [
			'Conversational voice integrations (such as Alexa Skills backed by AWS Lambda and S3)',
			'Bridging Oracle EBS data feeds with modern Node.js, JavaScript, and JSON workflows',
			'Rapid prototyping and adoption of new technologies aligned with core business systems',
		],
	},
];
