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
		title: 'Oracle E-Business Suite (EBS)',
		optionValue: 'Oracle E-Business Suite (EBS)',
		description: 'End-to-end Oracle EBS R12 application support, RICEW custom development, performance tuning, upgrades, and ongoing enhancements.',
		tags: ['Production Support & AMS', 'Custom Development (RICEW)', 'Performance Tuning', 'Upgrades & Migrations'],
		detail: 'From daily Application Management Services (AMS) and Oracle SR resolution to complex technical and functional enhancements across core EBS modules.',
		deliverables: [
			'Production Support & AMS, Performance Tuning, and Technical & Functional Enhancements',
			'Custom Development (RICEW) — OAF, ADF, Oracle Workflow, BI/XML Publisher, and PL/SQL',
			'Upgrades & Migrations (11i to R12) and Integration Development across enterprise modules',
		],
	},
	{
		id: 'cloud',
		number: '02',
		title: 'Oracle Cloud Solutions',
		optionValue: 'Oracle Cloud Solutions',
		description: 'Accelerate digital transformation with Oracle Fusion Cloud implementations, OIC integrations, OAC analytics, and managed cloud services.',
		tags: ['Oracle Fusion Cloud', 'Oracle Integration Cloud (OIC)', 'Oracle Analytics Cloud (OAC)', 'Managed Cloud Services'],
		detail: 'Full-lifecycle cloud consulting covering Fusion Cloud rollout, OIC orchestration, OAC reporting and insights, and ongoing cloud operations.',
		deliverables: [
			'Oracle Fusion Cloud Implementation and Cloud Migration & Modernization',
			'Oracle Integration Cloud (OIC) orchestration and Oracle Analytics Cloud (OAC) / OTBI reporting',
			'Managed Cloud Services ensuring reliability, security, and continuous optimization',
		],
	},
	{
		id: 'devops-automation',
		number: '03',
		title: 'DevOps & Automation',
		optionValue: 'DevOps & Automation',
		description: 'Streamline software delivery and ERP release cycles with Azure DevOps, CI/CD pipelines, Git workflows, and automated testing.',
		tags: ['Azure DevOps', 'CI/CD Pipeline Setup', 'Git Integration', 'Release Management'],
		detail: 'Modern engineering governance bringing repeatable CI/CD pipelines, structured version control, and automated validation to Oracle and cloud teams.',
		deliverables: [
			'Azure DevOps Implementation, CI/CD Pipeline Setup, and Release Management',
			'Version Control & Git Integration across development and deployment branches',
			'Test Automation and repeatable quality gates to reduce production defects',
		],
	},
	{
		id: 'enterprise-integration',
		number: '04',
		title: 'Enterprise Integration',
		optionValue: 'Enterprise Integration',
		description: 'Connect Oracle EBS, Fusion Cloud, and third-party applications seamlessly through resilient APIs and clean data migration pipelines.',
		tags: ['API Development', 'REST & SOAP Integrations', 'Third-Party Integrations', 'Data Migration'],
		detail: 'Standardized, fault-tolerant integration architecture unifying internal systems, external SaaS platforms, and cloud data repositories.',
		deliverables: [
			'API Development and REST & SOAP Integrations connecting Oracle and external platforms',
			'Third-Party System Integrations (such as HR, payroll, logistics, and partner feeds)',
			'Data Migration & Transformation with validated staging, mapping, and error reconciliation',
		],
	},
];
