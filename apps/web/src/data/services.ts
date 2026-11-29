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
		title: 'Oracle Technologies',
		optionValue: 'Oracle Technologies',
		description: 'Keep your most important data on a resilient foundation with practical, senior-level Oracle database expertise.',
		tags: ['Oracle Database', 'RAC & Data Guard', 'Performance tuning', 'Patch & upgrade planning'],
		detail: 'Hands-on support for architecture, SQL and instance tuning, patching, upgrades, high availability, and tested recovery strategies.',
		deliverables: [
			'Database health checks, AWR/ASH bottleneck analysis, and SQL tuning',
			'Zero-downtime upgrade planning, Data Guard failover drills, and RMAN recovery testing',
			'Licensing and resource right-sizing across on-premises and cloud footprints',
		],
	},
	{
		id: 'cloud',
		number: '02',
		title: 'Cloud Technologies',
		optionValue: 'Cloud Technologies',
		description: 'Build a cloud strategy that fits your operational reality, from landing zones and migrations to security and cost control.',
		tags: ['Oracle Cloud Infrastructure', 'AWS & Azure', 'Cloud migration', 'Security & FinOps'],
		detail: 'Target architecture design, workload readiness assessments, phased migration execution, and ongoing cloud governance.',
		deliverables: [
			'Workload assessment and phased migration blueprints with rollback safeguards',
			'Landing zone networking, IAM hardening, encryption, and backup policies',
			'Spend visibility and right-sizing to keep cloud bills predictable',
		],
	},
	{
		id: 'data-integration',
		number: '03',
		title: 'Data & Integration',
		optionValue: 'Data & Integration',
		description: 'Connect core systems reliably and turn fragmented operational data into clean, dependable pipelines.',
		tags: ['Data pipelines', 'System integration', 'ETL & replication', 'Data governance'],
		detail: 'Guidance and implementation for moving, synchronizing, and validating data across ERP, databases, and cloud analytics platforms.',
		deliverables: [
			'Near-real-time replication and reliable batch integration workflows',
			'Data quality checks, reconciliation, and schema evolution standards',
			'Cross-system API and database connectivity with clear monitoring',
		],
	},
	{
		id: 'programming-automation',
		number: '04',
		title: 'Programming & Automation',
		optionValue: 'Programming & Automation',
		description: 'Eliminate manual operational bottlenecks and improve reliability with clean, maintainable automation.',
		tags: ['Scripting & APIs', 'Infrastructure as Code', 'CI/CD workflows', 'Observability'],
		detail: 'Custom tooling, repeatable provisioning, automated health checks, and operational runbooks tailored to your engineering team.',
		deliverables: [
			'Automated provisioning, backup verification, and patching workflows',
			'Custom Python, Shell, SQL/PLSQL, and API utilities for daily operations',
			'Alerting thresholds and actionable diagnostics that reduce noisy pages',
		],
	},
	{
		id: 'emerging-technologies',
		number: '05',
		title: 'Emerging Technologies',
		optionValue: 'Emerging Technologies',
		description: 'Evaluate new tools and modernization approaches with a grounded view of cost, risk, and business value.',
		tags: ['AI readiness', 'Modernization', 'Architecture reviews', 'Technical roadmaps'],
		detail: 'Pragmatic advisory that connects modern capabilities—including AI-ready data foundations—to your existing systems without unnecessary churn.',
		deliverables: [
			'Vendor-neutral technology evaluations and proof-of-concept scoping',
			'Legacy modernization roadmaps aligned with team skills and budgets',
			'Data readiness assessments for analytics and intelligent workflows',
		],
	},
];
