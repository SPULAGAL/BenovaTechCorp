export type ServiceItem = {
	id: string;
	number: string;
	title: string;
	subtitle: string;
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
		subtitle: 'End-to-end Oracle EBS Consulting and Support',
		optionValue: 'Oracle E-Business Suite (EBS)',
		description: 'From implementation support to ongoing enhancements, we deliver reliable Oracle EBS solutions tailored to your business needs.',
		tags: ['Oracle EBS R12 Development', 'RICEW Objects', 'OAF Customizations', 'Oracle Workflow', 'XML Publisher Reports', 'Performance Tuning'],
		detail: 'We support the full development lifecycle including requirements analysis, technical design, development, testing, deployment, and post-production support across Supply Chain, Manufacturing, HRMS, Projects, Procurement, and Financials.',
		deliverables: [
			'Oracle EBS R12 Development, RICEW Objects, OAF Customizations, and Oracle Workflow',
			'XML Publisher Reports, Data Conversions, and API & Interface Development',
			'Performance Tuning and Production Support across core functional modules',
		],
	},
	{
		id: 'cloud',
		number: '02',
		title: 'Oracle Fusion Cloud & OIC',
		subtitle: 'Accelerate Cloud Transformation',
		optionValue: 'Oracle Fusion Cloud & OIC',
		description: 'Leverage Oracle Cloud technologies to modernize business processes and seamlessly connect systems across your enterprise.',
		tags: ['Oracle Fusion Applications', 'PaaS Services', 'Oracle Integration Cloud (OIC)', 'Oracle ATP Database', 'REST & SOAP Services'],
		detail: 'We design and implement scalable cloud and PaaS integration solutions, enabling secure data exchange between Oracle Cloud, EBS, third-party applications, and partner ecosystems.',
		deliverables: [
			'Oracle Fusion Applications, PaaS Services, and Oracle Integration Cloud (OIC) orchestration',
			'Oracle ATP Database connectivity and REST APIs • SOAP Services',
			'Application Extensions (VBCS/ADF) and Cloud Migration Services',
		],
	},
	{
		id: 'analytics',
		number: '03',
		title: 'Oracle Analytics Cloud (OAC)',
		subtitle: 'Data-Driven Decision Making',
		optionValue: 'Oracle Analytics Cloud (OAC)',
		description: 'Transform your enterprise data into meaningful insights through powerful analytics and reporting solutions.',
		tags: ['OAC Dashboards', 'Executive Reporting', 'KPI Monitoring', 'Data Visualization', 'Business Intelligence Solutions', 'Data Warehousing'],
		detail: 'We create modern analytics platforms that enable business leaders to monitor performance, identify trends, and make informed decisions faster.',
		deliverables: [
			'OAC Dashboards, Executive Reporting, and real-time KPI Monitoring',
			'Interactive Data Visualization and Business Intelligence Solutions',
			'Enterprise Data Warehousing models aligned with Oracle EBS and Fusion Cloud',
		],
	},
	{
		id: 'devops',
		number: '04',
		title: 'Azure DevOps & CI/CD',
		subtitle: 'Modern Development and Release Management',
		optionValue: 'Azure DevOps & CI/CD',
		description: 'Improve development efficiency and software quality with modern DevOps practices and automation.',
		tags: ['Azure DevOps', 'Git Repositories', 'Branch Management', 'CI/CD Pipelines', 'Build Automation', 'Release Automation'],
		detail: 'We help organizations establish DevOps practices that accelerate development cycles while maintaining quality, stability, and governance.',
		deliverables: [
			'Azure DevOps setup, Git Repositories, and Branch Management workflows',
			'CI/CD Pipelines, Build Automation, and Release Automation',
			'Agile Delivery governance and repeatable deployment quality checks',
		],
	},
	{
		id: 'integrations',
		number: '05',
		title: 'Enterprise Integrations & Data Migration',
		subtitle: 'Seamless Connectivity Across Systems',
		optionValue: 'Enterprise Integrations & Data Migration',
		description: 'Connect business-critical applications and ensure accurate, secure movement of enterprise data.',
		tags: ['Oracle APIs', 'Open Interfaces', 'OIC Integrations', 'Third-Party Integrations', 'Data Conversions', 'ETL Solutions'],
		detail: 'We design and implement robust integration architectures that connect Oracle applications with HR, Payroll, ERP, CRM, and external partner systems.',
		deliverables: [
			'Oracle APIs, Open Interfaces, and scalable OIC & Third-Party Integrations',
			'Validated Data Conversions, ETL Solutions, and staging error handling',
			'End-to-end Cloud Migration data pipelines with reconciliation controls',
		],
	},
];
