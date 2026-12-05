/**
 * Cybersecurity hub (/services/cybersecurity/) and its six service pages.
 * Facts come from the old site's security pages (cybersecurity-services, vapt-services,
 * cybersecurity-assessment, soc-services, siem-services, compliance-cybersecurity,
 * cloud-security-services) and the VAPT scope Codea confirmed on 2026-12-03.
 * TODO_CONFIRM: frameworks, SIEM platforms and compliance standards are as listed on the old site;
 * SOC in-house vs partner is still open. Retesting stays as a general promise with no terms (Codea, 2026-12-05).
 * Certifications (2026-12-05): EC-Council ECSA and AC|CISO, from the security lead's LinkedIn profile. The maintainer
 * confirmed more than one team member is certified, so the copy speaks of the team.
 * The screens are illustrations, not real client data.
 */
import type { Screen } from './fr8';

export type Item = { icon: string; title: string; text: string; points?: string[] };
export type Step = { title: string; text: string };
export type Stage = { text: string; outcomes: string[] };
/** Who secures each cloud layer under each service model (components/cyber/SharedResponsibility.astro).
 *  `owner` has one entry per model, in the same order as `models`. */
export type Owner = 'you' | 'shared' | 'provider';
export type Responsibility = {
  models: { id: string; short: string; name: string; text: string }[];
  layers: { label: string; icon: string; owner: Owner[] }[];
  help: string;
};

export type CyberService = {
  slug: string;
  name: string;
  icon: string;
  solves: string;
  summary: string;
  seoTitle: string;
  description: string;
  title: string;
  lead: string;
  cta: string;
  screen: Screen;
  intro: { problem: string; whatTitle: string; what: string };
  /** `groups` splits the scope into stages (VAPT: find, then prove); each lists its items by title. */
  scope: { title: string; lead: string; items: Item[]; groups?: { kicker: string; title: string; text: string; items: string[] }[] };
  approach: Step[];
  deliverables: Step[];
  stack?: { id: string; nav: string; title: string; lead: string; items: { name: string; text: string }[]; note?: string };
  stages: { startups: Stage; enterprises: Stage };
  /** optional benefits band (icon, title, text), shown before the engagement models */
  benefits?: Item[];
  /** optional shared responsibility diagram (cloud security), shown after the intro */
  responsibility?: Responsibility;
  models: Step[];
  faq: { q: string; a: string }[];
};

/** Interest options on the security enquiry form. */
export const interests = ['Penetration testing (VAPT)', 'Security assessment', 'Managed SOC', 'SIEM', 'Compliance', 'Cloud security'];

/** What VAPT covers (confirmed by Codea: "we test everything"). */
export const coverage = ['Web applications', 'Mobile apps', 'APIs', 'Networks', 'Cloud', 'Wireless', 'Social engineering'];

export const services: CyberService[] = [
  /* ------------------------------------------------------------------ VAPT */
  {
    slug: 'vapt',
    name: 'Penetration testing (VAPT)',
    icon: 'bug',
    summary: 'We attack your applications and infrastructure the way real attackers would, then show you how to fix what we find.',
    solves: 'Security flaws that attackers could use to get in.',
    seoTitle: 'VAPT services: vulnerability assessment & penetration testing',
    description: 'Codea VAPT services test web and mobile apps, APIs, networks, cloud, wireless and people the way attackers would, then deliver a risk-ranked report, fix guidance and retesting.',
    title: 'Vulnerability assessment and penetration testing (VAPT)',
    lead: 'Our security team tests your applications, networks and cloud the way real attackers would. You get every finding ranked by risk, proof of how it can be exploited, clear fix guidance and a retest to confirm each fix works.',
    cta: 'Request a VAPT quote',
    screen: {
      url: 'Penetration test report',
      title: 'Customer portal · findings',
      meta: 'Web app and API · retest stage',
      kpis: [
        { label: 'Critical', value: '1', note: 'Fixed' },
        { label: 'High', value: '3', note: '2 retested' },
        { label: 'Medium', value: '7', note: '4 open', down: true },
        { label: 'Low', value: '12', note: 'Scheduled' },
      ],
      head: ['Finding', 'Severity', 'CVSS', 'Status'],
      rows: [
        ['SQL injection in search', 'Critical', '9.8', 'ok:Fixed'],
        ['Broken access control (API)', 'High', '8.1', 'ok:Retest passed'],
        ['Stored XSS in profile page', 'High', '7.4', 'info:Retesting'],
        ['Weak TLS configuration', 'Medium', '5.3', 'warn:Open'],
      ],
    },
    intro: {
      problem: 'Untested systems leave you open to breaches, data loss and downtime. A single exploitable weakness can cost money, customer data and trust. VAPT finds those weaknesses and helps you close them before anyone else finds them.',
      whatTitle: 'What is VAPT?',
      what: 'Vulnerability assessment finds weaknesses across your systems. Penetration testing then attacks them in a controlled way to prove which ones are exploitable and what an attacker could reach. Together they show your real risk. VAPT is most valuable before a product launch, before a compliance audit and after major system changes.',
    },
    scope: {
      title: 'What we test',
      lead: 'Every way into your business: applications, infrastructure, cloud and people.',
      items: [
        { icon: 'globe', title: 'Web applications', text: 'Authentication, access control, injection, business logic and data exposure, tested by hand as well as with tools.' },
        { icon: 'smartphone', title: 'Mobile apps (iOS and Android)', text: 'How the app stores data, talks to its backend and protects user accounts.' },
        { icon: 'plug', title: 'APIs', text: 'REST and other APIs checked for broken authorization, data leaks and ways to manipulate your systems.' },
        { icon: 'network', title: 'Networks and servers', text: 'External and internal entry points, servers, endpoints, missing patches and insecure configuration.' },
        { icon: 'cloud', title: 'Cloud', text: 'Misconfigurations, exposed storage and over-permissive access in AWS, Azure and Google Cloud.' },
        { icon: 'wifi', title: 'Wireless', text: 'Wi-Fi security, segmentation and whether a nearby attacker could reach your internal network.' },
        { icon: 'users', title: 'Social engineering', text: 'Controlled phishing tests that show how well your people and processes hold up.' },
        { icon: 'settings', title: 'Configuration and patching', text: 'Systems checked for missing updates, default settings and weak hardening.' },
      ],
      // the old VAPT page split its scope into assessment and testing
      groups: [
        { kicker: 'Find', title: 'Vulnerability assessment', text: 'A systematic review of your networks, systems and configuration that uncovers weaknesses.', items: ['Networks and servers', 'Configuration and patching', 'Cloud'] },
        { kicker: 'Prove', title: 'Penetration testing', text: 'Targeted, controlled attacks that show which weaknesses can really be exploited and how well your controls hold up.', items: ['Web applications', 'Mobile apps (iOS and Android)', 'APIs', 'Wireless', 'Social engineering'] },
      ],
    },
    approach: [
      { title: 'Reconnaissance', text: 'We map your systems and the ways an attacker could get in.' },
      { title: 'Find vulnerabilities', text: 'Automated scanning plus manual testing to find weaknesses.' },
      { title: 'Controlled exploitation', text: 'We safely attack each weakness to prove whether it can be used.' },
      { title: 'Validate risk', text: 'Each finding is rated by real-world severity and business impact.' },
      { title: 'Report and retest', text: 'Clear findings and fixes, then we retest to confirm they work.' },
    ],
    deliverables: [
      { title: 'Detailed report', text: 'Every issue we found, with the technical detail your team needs.' },
      { title: 'Proof of concept', text: 'Controlled demonstrations of how each vulnerability can be exploited.' },
      { title: 'Risk ratings', text: 'Findings ranked by severity, impact and urgency, using CVSS.' },
      { title: 'Remediation roadmap', text: 'Clear, prioritized guidance on how to fix each issue.' },
      { title: 'Retesting', text: 'We check your fixes and confirm each vulnerability is closed.' },
    ],
    stack: {
      id: 'methods',
      nav: 'Methods',
      title: 'Manual expertise, proven methods',
      lead: 'Tools find the obvious issues. Our EC-Council certified testers (ECSA) find the ones tools miss, such as flaws in business logic and chained attacks.',
      items: [
        { name: 'OWASP', text: 'Web, API and mobile testing follows OWASP guidance.' },
        { name: 'NIST', text: 'Testing and reporting aligned with NIST practice.' },
        { name: 'CVSS', text: 'An industry-standard score for every finding.' },
        { name: 'Manual + automated', text: 'Expert testing backed by scanning tools.' },
      ],
    },
    stages: {
      startups: { text: 'Focused testing for fast-moving teams, so your MVP or new release launches without obvious holes.', outcomes: ['A secure, confident product launch', 'Risks found early, while they are cheap to fix', 'Faster readiness for compliance and customer security reviews'] },
      enterprises: { text: 'VAPT across large environments, combining compliance-driven testing with regular validation.', outcomes: ['Less risk across the whole organization', 'Testing aligned with your compliance standards', 'Ongoing proof that your controls work'] },
    },
    models: [
      { title: 'One-time test', text: 'A single engagement to find and fix vulnerabilities.' },
      { title: 'Periodic testing', text: 'Tests at regular, scheduled intervals.' },
      { title: 'Continuous testing', text: 'Ongoing testing that keeps up with your releases.' },
      { title: 'Compliance-driven', text: 'Testing scoped around your audit requirements.' },
    ],
    faq: [
      { q: 'What is VAPT?', a: 'VAPT combines vulnerability assessment, which finds weaknesses, with penetration testing, which attacks them in a controlled way to prove which ones are exploitable. Together they show your real security risk.' },
      { q: 'What can you test?', a: 'Web and mobile applications, APIs, networks and servers, cloud environments, wireless networks, and your people through controlled social engineering.' },
      { q: 'How often should we run VAPT?', a: 'At least once a year, and after any major system change, new release or deployment.' },
      { q: 'How long does a penetration test take?', a: 'It depends on scope. Most engagements take from a few days to a couple of weeks.' },
      { q: 'Do you retest after we fix the issues?', a: 'Yes. Retesting is part of the engagement: we check each fix and confirm the vulnerability is closed.' },
      { q: 'Is VAPT required for compliance?', a: 'Many standards and customer security reviews expect regular penetration testing as evidence that your security controls work.' },
      { q: 'How much does VAPT cost?', a: 'It depends on how many applications, systems and locations are in scope and how complex they are. Tell us what you need tested and we will send a quote.' },
    ],
  },

  /* ------------------------------------------------------------ Assessment */
  {
    slug: 'assessment',
    name: 'Security assessment',
    icon: 'scan-search',
    summary: 'A structured review of your infrastructure, applications, access and policies that shows where you stand and what to fix first.',
    solves: 'Unknown risks that lead to breaches, data loss or downtime.',
    seoTitle: 'Cybersecurity risk & compliance assessment services',
    description: 'A Codea cybersecurity assessment reviews your network, cloud, applications, access controls and policies, then gives you a risk register, gap analysis and remediation roadmap.',
    title: 'Cybersecurity risk and compliance assessment',
    lead: 'Find the security gaps, misconfigurations and compliance risks across your IT environment. We review your infrastructure, applications, access and policies, then give you a clear picture of where you stand and what to fix first.',
    cta: 'Request a security assessment',
    screen: {
      url: 'Security assessment · risk register',
      title: 'Risk register',
      meta: '148 assets reviewed',
      kpis: [
        { label: 'High risks', value: '6', note: 'Fix first', down: true },
        { label: 'Medium', value: '19', note: 'Planned' },
        { label: 'Control gaps', value: '14', note: 'vs ISO 27001' },
      ],
      head: ['Risk', 'Area', 'Impact', 'Priority'],
      rows: [
        ['Admin accounts without MFA', 'Identity', 'High', 'coral:Fix now'],
        ['Unpatched VPN gateway', 'Network', 'High', 'coral:Fix now'],
        ['Public storage bucket', 'Cloud', 'Medium', 'warn:30 days'],
        ['No incident response plan', 'Policy', 'Medium', 'info:90 days'],
      ],
    },
    intro: {
      problem: 'Most organizations cannot see their whole security picture, so misconfigurations and hidden weaknesses go unnoticed until something goes wrong. An assessment gives you a clear baseline and a plan.',
      whatTitle: 'Assessment, audit or penetration test?',
      what: 'An audit formally checks you against a standard. A penetration test attacks specific systems to prove what can be exploited. An assessment is broader: it reviews your overall security health across technology, access and policy, and tells you what to improve.',
    },
    scope: {
      title: 'What we review',
      lead: 'Infrastructure, applications, identity and governance, in one structured review.',
      items: [
        { icon: 'network', title: 'Network security', text: 'Network layers checked for vulnerabilities, misconfigurations and exposed attack surface.' },
        { icon: 'cloud', title: 'Cloud posture', text: 'Gaps and compliance risks across AWS, Azure and Google Cloud.' },
        { icon: 'code', title: 'Application security', text: 'How your applications are built and deployed, and where they are weak.' },
        { icon: 'key-round', title: 'Identity and access', text: 'Who can access what, checked against least-privilege access.' },
        { icon: 'file-text', title: 'Policies and governance', text: 'Your security policies and processes, compared with industry standards and regulations.' },
      ],
    },
    approach: [
      { title: 'Identify assets', text: 'We agree the scope and list your critical systems and data.' },
      { title: 'Find risks', text: 'We look for vulnerabilities across systems, networks and access.' },
      { title: 'Assess exposure', text: 'We work out how each weakness could be exploited.' },
      { title: 'Gap analysis', text: 'We compare your controls with best practice and standards.' },
      { title: 'Prioritize', text: 'Risks are ranked by impact and likelihood, so you fix the right things first.' },
    ],
    deliverables: [
      { title: 'Risk register', text: 'Every risk we found, with a severity score.' },
      { title: 'Attack surface map', text: 'A clear map of the ways into your systems.' },
      { title: 'Gap analysis report', text: 'Where your controls fall short of best practice.' },
      { title: 'Compliance alignment', text: 'How you measure up against the standards that apply to you.' },
      { title: 'Remediation roadmap', text: 'A structured, prioritized plan to close the gaps.' },
      { title: 'Executive summary', text: 'A short, plain-language summary for leadership.' },
    ],
    stack: {
      id: 'frameworks',
      nav: 'Frameworks',
      title: 'Benchmarked against recognized frameworks',
      lead: 'We measure your security against established standards, so the results mean something to auditors, customers and your board.',
      items: [
        { name: 'ISO 27001', text: 'The international standard for information security management.' },
        { name: 'NIST', text: 'US guidance for identifying and managing cyber risk.' },
        { name: 'RBI guidelines', text: 'For banks and financial institutions regulated in India.' },
      ],
    },
    stages: {
      startups: { text: 'A foundational review for cloud-first teams, with help getting ready for compliance.', outcomes: ['A clear security baseline', 'The few fixes that matter most, first', 'Readiness for customer security questionnaires'] },
      enterprises: { text: 'A full assessment covering large-scale infrastructure, governance and policy.', outcomes: ['Visibility across the whole environment', 'Risks ranked for leadership decisions', 'A roadmap the whole team can follow'] },
    },
    models: [
      { title: 'One-time assessment', text: 'A baseline review with prioritized recommendations.' },
      { title: 'Annual review', text: 'Repeat the assessment each year to track progress.' },
      { title: 'After major change', text: 'A review after a migration, merger or big release.' },
      { title: 'Assessment + testing', text: 'Combine it with VAPT to prove what can be exploited.' },
    ],
    faq: [
      { q: 'What is a cybersecurity assessment?', a: 'A structured review of your IT environment that finds security gaps, vulnerabilities and compliance risks, and tells you what to fix first.' },
      { q: 'How is it different from penetration testing?', a: 'An assessment gives a broad view of your overall security posture. A penetration test goes deep on specific systems and attacks them to prove what can be exploited. Many organizations start with an assessment, then test.' },
      { q: 'How often should we have one?', a: 'At least once a year, and after significant changes to your infrastructure, applications or cloud.' },
      { q: 'What do we get at the end?', a: 'A risk register with severity scores, an attack surface map, a gap analysis, compliance insights, a remediation roadmap and an executive summary for leadership.' },
      { q: 'How much does an assessment cost?', a: 'It depends on the size of your environment and how deep the review needs to go. Tell us about your setup and we will send a quote.' },
    ],
  },

  /* ------------------------------------------------------------------- SOC */
  {
    slug: 'soc',
    name: 'Managed SOC',
    icon: 'radar',
    summary: '24/7 monitoring, threat detection and incident response, without building your own security operations center.',
    solves: 'Threats that go unnoticed or are handled too slowly.',
    seoTitle: 'Managed SOC services: 24/7 threat monitoring and response',
    description: 'Codea managed SOC services give you 24/7 security monitoring, threat detection, incident response and EDR, without the cost of building an in-house security operations center.',
    title: 'Managed SOC: 24/7 threat monitoring and response',
    lead: 'Our security operations team watches your systems around the clock, detects threats as they happen and responds before they spread. You get enterprise-grade protection without building and staffing your own SOC.',
    cta: 'Request a SOC consultation',
    screen: {
      url: 'Managed SOC · live alerts',
      title: 'Alert queue',
      meta: 'Monitored 24/7',
      kpis: [
        { label: 'Events today', value: '1.2M', note: 'Collected' },
        { label: 'Alerts', value: '38', note: 'Triaged' },
        { label: 'Incidents', value: '2', note: 'Contained' },
      ],
      head: ['Time', 'Alert', 'Severity', 'Status'],
      rows: [
        ['02:14', 'Impossible travel sign-in', 'High', 'ok:Contained'],
        ['03:40', 'Malware blocked on laptop', 'High', 'ok:Resolved'],
        ['09:05', 'Brute-force on VPN', 'Medium', 'info:Investigating'],
        ['11:22', 'New admin account created', 'Medium', 'warn:Awaiting client'],
      ],
    },
    intro: {
      problem: 'Threats move fast, and the longer an attack goes unnoticed, the more damage it does. Building an in-house SOC means tools, round-the-clock staff and constant training. A managed SOC gives you the same protection as a service.',
      whatTitle: 'What is a managed SOC?',
      what: 'A security operations center (SOC) is the team that monitors, detects and responds to threats across your IT environment. With SOC as a service, our specialists do this for you, using SIEM, EDR and threat intelligence, so you get continuous visibility and control without the investment.',
    },
    scope: {
      title: 'Core SOC capabilities',
      lead: 'Continuous visibility and accurate detection across your environment.',
      items: [
        { icon: 'eye', title: '24/7 security monitoring', text: 'Systems and network activity watched around the clock, so nothing goes unnoticed.' },
        { icon: 'git-merge', title: 'Threat detection and correlation', text: 'Related events are linked to spot real attacks and cut out noise.' },
        { icon: 'siren', title: 'Incident triage and response', text: 'Alerts are analyzed, prioritized and acted on to stop incidents spreading.' },
        { icon: 'laptop', title: 'Endpoint detection and response (EDR)', text: 'Real-time protection for laptops, servers and user devices.' },
        { icon: 'globe', title: 'Threat intelligence', text: 'Global threat intelligence helps us spot emerging risks early.' },
      ],
    },
    approach: [
      { title: 'Collect', text: 'Security data from endpoints, networks and systems flows into one place.' },
      { title: 'Detect', text: 'Real-time detection rules flag suspicious activity.' },
      { title: 'Analyze', text: 'Analysts validate alerts and prioritize genuine incidents.' },
      { title: 'Respond', text: 'We contain the threat and guide the fix.' },
      { title: 'Keep watching', text: 'Monitoring continues around the clock, and detection keeps improving.' },
    ],
    deliverables: [
      { title: 'Real-time alerts', text: 'You hear about genuine incidents as they happen.' },
      { title: 'Incident reports', text: 'What happened, what we did and what to change.' },
      { title: 'Threat analysis', text: 'In-depth analysis of significant threats.' },
      { title: 'Monthly posture summary', text: 'A regular view of your security, trends and improvements.' },
      { title: 'Remediation advice', text: 'Practical recommendations to prevent repeat incidents.' },
    ],
    stack: {
      id: 'technology',
      nav: 'Technology',
      title: 'The technology behind the team',
      lead: 'Our analysts work with integrated tools that bring your security data together and act on it fast.',
      items: [
        { name: 'SIEM', text: 'Collects and correlates security data from every source.' },
        { name: 'EDR', text: 'Real-time protection and response on endpoints.' },
        { name: 'Log management', text: 'Normalized logs for monitoring and compliance.' },
        { name: 'Threat intelligence', text: 'Feeds that help us spot new attack patterns.' },
      ],
    },
    stages: {
      startups: { text: 'Enterprise-level monitoring without the cost and complexity of hiring a security team.', outcomes: ['24/7 cover from day one', 'No tools or staff to buy', 'Evidence of monitoring for customers and auditors'] },
      enterprises: { text: 'Fully managed or co-managed operations alongside your own IT and security staff.', outcomes: ['Faster detection and response', 'Less alert fatigue for your team', 'Continuous visibility across complex environments'] },
    },
    // "Key benefits" on the old SOC page
    benefits: [
      { icon: 'zap', title: 'Faster threat detection', text: 'Threats are caught early, before they can escalate.' },
      { icon: 'timer', title: 'Shorter time to respond', text: 'Faster containment and resolution, cutting mean time to respond (MTTR).' },
      { icon: 'eye', title: 'Continuous visibility', text: 'Uninterrupted insight into your environment, 24/7.' },
      { icon: 'piggy-bank', title: 'Cost efficiency', text: 'No in-house SOC to build, equip and staff.' },
    ],
    models: [
      { title: 'Fully managed SOC', text: 'We own monitoring and response end to end.' },
      { title: 'Co-managed SOC', text: 'We work alongside your internal team.' },
      { title: 'SOC + SIEM', text: 'Monitoring together with SIEM setup and tuning.' },
      { title: 'Custom monitoring', text: 'Configured around your specific infrastructure.' },
    ],
    faq: [
      { q: 'What is a managed SOC?', a: 'A security operations center run for you as a service: a team that monitors, detects and responds to threats across your IT environment around the clock.' },
      { q: 'Do small businesses need a SOC?', a: 'Attackers target businesses of every size. A managed SOC gives smaller teams enterprise-level monitoring without the cost of building one in-house.' },
      { q: 'What is the difference between SOC and SIEM?', a: 'SIEM is the technology that collects and analyzes security data. The SOC is the team that uses SIEM and other tools to investigate and respond to threats.' },
      { q: 'Can you work with our existing IT team?', a: 'Yes. In a co-managed model we work alongside your team, and you decide who handles what.' },
      { q: 'How much does a managed SOC cost?', a: 'It depends on the size and complexity of your environment. A managed SOC usually costs much less than building and staffing your own. Contact us for a quote.' },
    ],
  },

  /* ------------------------------------------------------------------ SIEM */
  {
    slug: 'siem',
    name: 'SIEM',
    icon: 'activity',
    summary: 'We design, deploy and tune a SIEM that brings all your security data into one place and turns it into useful alerts.',
    solves: 'Limited visibility and control over security events.',
    seoTitle: 'SIEM services: implementation, tuning and monitoring',
    description: 'Codea SIEM services cover platform selection, implementation, log onboarding, detection rules, alert tuning and compliance dashboards on Splunk, IBM QRadar, Elastic and Microsoft Sentinel.',
    title: 'SIEM services for centralized security monitoring',
    lead: 'See everything in one place. We design, deploy and tune a SIEM that brings security data from all your systems together, so threats are spotted faster and audits are easier.',
    cta: 'Request a SIEM consultation',
    screen: {
      url: 'SIEM · log sources',
      title: 'Log sources',
      meta: 'All sources reporting',
      kpis: [
        { label: 'Log sources', value: '42', note: 'Onboarded' },
        { label: 'Detection rules', value: '186', note: 'Active' },
        { label: 'Alerts today', value: '24', note: 'After tuning' },
      ],
      head: ['Source', 'Type', 'Events / day', 'Status'],
      rows: [
        ['Microsoft 365', 'Cloud', '2.4M', 'ok:Healthy'],
        ['Firewall cluster', 'Network', '8.1M', 'ok:Healthy'],
        ['Linux web servers', 'Server', '960K', 'ok:Healthy'],
        ['ERP database', 'Application', '310K', 'info:Onboarding'],
      ],
    },
    intro: {
      problem: 'Security data usually sits in many disconnected systems, which makes it hard to see what is happening and slow to spot an attack. A SIEM brings it all into one place.',
      whatTitle: 'What is SIEM?',
      what: 'Security information and event management (SIEM) collects and analyzes security data from across your systems in real time. SIEM is the technology. A SOC is the team that uses it to monitor and respond to threats. We can set up your SIEM, run it for you, or both.',
    },
    scope: {
      title: 'SIEM services we offer',
      lead: 'From choosing a platform to tuning the alerts your team sees every day.',
      items: [
        { icon: 'drafting-compass', title: 'Platform selection and design', text: 'We assess your environment and design an architecture on the platform that suits you.' },
        { icon: 'server', title: 'Implementation and deployment', text: 'Full setup and configuration of a stable, production-ready SIEM.' },
        { icon: 'file-input', title: 'Log source onboarding', text: 'Logs from all your systems brought in and normalized into one format.' },
        { icon: 'target', title: 'Detection use cases', text: 'Custom rules that detect the threats that matter to your business.' },
        { icon: 'sliders-horizontal', title: 'Alert tuning', text: 'Detection refined to cut false positives and alert fatigue.' },
        { icon: 'layout-dashboard', title: 'Compliance dashboards', text: 'Automated reports and dashboards that make audits simpler.' },
      ],
    },
    approach: [
      { title: 'Assess', text: 'We review your systems, risks and reporting needs.' },
      { title: 'Design', text: 'We choose the platform and design a scalable architecture.' },
      { title: 'Deploy', text: 'We install, configure and connect your log sources.' },
      { title: 'Build detections', text: 'We write correlation rules and dashboards for your risks.' },
      { title: 'Tune', text: 'We refine alerts so your team sees real threats, not noise.' },
    ],
    deliverables: [
      { title: 'Architecture design', text: 'A documented SIEM design built to scale.' },
      { title: 'Log integration', text: 'Your log sources connected and normalized.' },
      { title: 'Correlation rules', text: 'Detection rules and alerts configured for your risks.' },
      { title: 'Security dashboards', text: 'Real-time views of your security events.' },
      { title: 'Compliance reports', text: 'Automated, audit-ready reporting.' },
    ],
    stack: {
      id: 'platforms',
      nav: 'Platforms',
      title: 'SIEM platforms we work with',
      lead: 'We help you choose the right platform, or get more out of the one you already have.',
      items: [
        { name: 'Splunk', text: 'Real-time monitoring and advanced analytics.' },
        { name: 'IBM QRadar', text: 'Threat detection with centralized management.' },
        { name: 'Elastic Security', text: 'Scalable analysis for dynamic environments.' },
        { name: 'Microsoft Sentinel', text: 'Cloud-native SIEM with built-in automation.' },
      ],
    },
    stages: {
      startups: { text: 'Lightweight, cloud-integrated deployments that are quick to set up and cost-efficient.', outcomes: ['Fast deployment', 'Costs that scale with your data', 'Security that grows with you'] },
      enterprises: { text: 'Large-scale log ingestion and integration across complex, distributed infrastructure.', outcomes: ['One view across every system', 'Streamlined security operations', 'Audit-ready data at scale'] },
    },
    // "Operational benefits" on the old SIEM page
    benefits: [
      { icon: 'scan-eye', title: 'Centralized visibility', text: 'One view of security across your whole IT infrastructure.' },
      { icon: 'zap', title: 'Faster threat detection', text: 'Advanced analytics spot attacks sooner.' },
      { icon: 'bell-off', title: 'Fewer false positives', text: 'Alert tuning cuts the noise, so your team sees real threats.' },
      { icon: 'clipboard-check', title: 'Compliance readiness', text: 'Audit-ready data and reports, whenever you need them.' },
    ],
    models: [
      { title: 'Implementation project', text: 'We design and deploy, then hand over to your team.' },
      { title: 'Health check and tuning', text: 'We improve a SIEM you already have.' },
      { title: 'Managed SIEM', text: 'We run and tune it for you on an ongoing basis.' },
      { title: 'SIEM + SOC', text: 'Combined with 24/7 monitoring and response by our SOC.' },
    ],
    faq: [
      { q: 'What are SIEM services?', a: 'Services to design, deploy, run and tune a SIEM, the platform that collects, correlates and analyzes security data so threats can be detected in real time.' },
      { q: 'What is the difference between SIEM and SOC?', a: 'SIEM is the technology platform. The SOC is the team that uses it to investigate and respond to incidents. We offer both.' },
      { q: 'Which SIEM platform should we use?', a: 'It depends on your systems, data volumes, team and budget. We work with Splunk, IBM QRadar, Elastic Security and Microsoft Sentinel, and recommend one after assessing your environment.' },
      { q: 'How long does a SIEM implementation take?', a: 'From a few weeks to several months, depending on the size of your infrastructure and how many log sources are involved.' },
      { q: 'How much does SIEM cost?', a: 'It depends mainly on data volume and the deployment model. Cloud-based SIEM is often the most cost-efficient. Contact us for a quote.' },
    ],
  },

  /* ------------------------------------------------------------ Compliance */
  {
    slug: 'compliance',
    name: 'Compliance',
    icon: 'clipboard-check',
    summary: 'Readiness assessments, gap analysis, policies, controls and audit support for ISO 27001, SOC 2, PCI DSS, HIPAA and more.',
    solves: 'Failed audits, penalties and lost deals from non-compliance.',
    seoTitle: 'Cybersecurity compliance services: ISO 27001, SOC 2, PCI DSS, HIPAA',
    description: 'Codea helps you meet ISO 27001, SOC 2, PCI DSS, HIPAA and RBI requirements with readiness assessments, gap analysis, policies, control implementation and audit support.',
    title: 'Cybersecurity compliance, from readiness to audit',
    lead: 'Meet regulatory and industry requirements and stay audit-ready. We assess where you stand, close the gaps, write the policies, implement the controls and support you through the audit.',
    cta: 'Request a compliance assessment',
    screen: {
      url: 'Compliance · readiness tracker',
      title: 'ISO 27001 readiness',
      meta: 'Audit in 10 weeks',
      kpis: [
        { label: 'Controls', value: '93', note: 'In scope' },
        { label: 'Implemented', value: '71', note: '76%' },
        { label: 'Gaps', value: '7', note: 'Being closed', down: true },
      ],
      head: ['Control', 'Area', 'Owner', 'Status'],
      rows: [
        ['Access control policy', 'Policy', 'IT', 'ok:Done'],
        ['Supplier security reviews', 'Operations', 'Procurement', 'info:In progress'],
        ['Backup restore testing', 'Technical', 'IT', 'info:In progress'],
        ['Security awareness training', 'People', 'HR', 'warn:Gap'],
      ],
    },
    intro: {
      problem: 'Regulations and customer requirements around security and data protection keep growing. Falling short can mean failed audits, penalties and lost deals. We give you a clear process and expert support to get compliant and stay that way.',
      whatTitle: 'Compliance and security work together',
      what: 'Cybersecurity compliance means following the laws, regulations and industry standards that protect data and systems. Compliance sets the rules; security makes sure they are actually enforced. We help with both, so you pass the audit and are genuinely better protected.',
    },
    scope: {
      title: 'Compliance services we offer',
      lead: 'A framework-aligned approach to assess, build and prove your readiness.',
      items: [
        { icon: 'gauge', title: 'Readiness assessment', text: 'Your current security measured against the requirements that apply to you.' },
        { icon: 'split', title: 'Gap analysis', text: 'Exactly where your practices fall short of the standard.' },
        { icon: 'file-text', title: 'Policies and documentation', text: 'Security policies and procedures written or aligned to what auditors expect.' },
        { icon: 'shield-check', title: 'Control implementation', text: 'Guidance and hands-on help putting the required controls in place.' },
        { icon: 'clipboard-check', title: 'Audit support and remediation', text: 'Support during the audit, and help resolving findings afterwards.' },
      ],
    },
    approach: [
      { title: 'Requirements', text: 'We confirm which standards apply and what they require.' },
      { title: 'Gap analysis', text: 'We compare your current practices with those requirements.' },
      { title: 'Policies and controls', text: 'We write policies and help implement the controls.' },
      { title: 'Audit preparation', text: 'We check you are ready and prepare the evidence.' },
      { title: 'Certification support', text: 'We support you through the audit and fix any findings.' },
    ],
    deliverables: [
      { title: 'Gap analysis report', text: 'Where you stand against each requirement.' },
      { title: 'Audit-ready policy set', text: 'Policies and procedures aligned with the standard.' },
      { title: 'Control roadmap', text: 'A plan to implement the missing controls.' },
      { title: 'Audit readiness checklist', text: 'Everything the auditor will look for, checked off.' },
      { title: 'Remediation plan', text: 'Clear actions to close each finding.' },
    ],
    stack: {
      id: 'frameworks',
      nav: 'Frameworks',
      title: 'Frameworks we support',
      lead: 'We help you meet the standards your customers, regulators and partners ask for.',
      items: [
        { name: 'ISO 27001 / 27701', text: 'Information security and privacy management systems.' },
        { name: 'SOC 2', text: 'Trust services criteria for handling customer data.' },
        { name: 'PCI DSS', text: 'Secure processing and storage of payment card data.' },
        { name: 'HIPAA', text: 'Protecting patient data for US healthcare organizations.' },
        { name: 'RBI / NBFC guidelines', text: 'For banks and financial institutions regulated in India.' },
      ],
    },
    stages: {
      startups: { text: 'Fast-tracked SOC 2 and ISO 27001 readiness that keeps pace with your business.', outcomes: ['Faster certification', 'Stronger investor and customer confidence', 'A foundation that scales'] },
      enterprises: { text: 'Full programs covering governance, risk management and continuous monitoring.', outcomes: ['Better visibility of risk', 'Fewer compliance gaps', 'Compliance sustained at scale'] },
    },
    // "Benefits of our services" on the old compliance page
    benefits: [
      { icon: 'scale', title: 'Reduced regulatory risk', text: 'Fewer penalties and legal complications.' },
      { icon: 'calendar-check', title: 'Faster audit readiness', text: 'Structured preparation that gets you ready sooner.' },
      { icon: 'lock', title: 'Improved data security', text: 'Controls and best practice that genuinely protect your data, not just paperwork.' },
    ],
    models: [
      { title: 'Readiness program', text: 'Gap analysis and guidance to prepare.' },
      { title: 'Full implementation', text: 'From assessment through to certification.' },
      { title: 'Audit support', text: 'Help during the audit and with its findings.' },
      { title: 'Ongoing management', text: 'Continuous monitoring as requirements change.' },
    ],
    faq: [
      { q: 'What is cybersecurity compliance?', a: 'Following the regulations and industry standards that require you to handle data, systems and operations securely, such as ISO 27001, SOC 2, PCI DSS and HIPAA.' },
      { q: 'Which framework do we need?', a: 'It depends on your industry, where you operate and what your customers ask for. SaaS companies are often asked for SOC 2 or ISO 27001; anyone handling card payments needs PCI DSS; US healthcare needs HIPAA. We help you work out which apply.' },
      { q: 'How long does it take to become compliant?', a: 'From a few weeks to several months, depending on your current security maturity and the framework.' },
      { q: 'Is compliance mandatory?', a: 'In many industries it is required by law or by contract to protect sensitive data. Even where it is not, customers increasingly expect it.' },
      { q: 'How much does compliance support cost?', a: 'It depends on the framework, your scope and the size of your organization. Contact us for a quote based on where you are today.' },
    ],
  },

  /* --------------------------------------------------------- Cloud security */
  {
    slug: 'cloud-security',
    name: 'Cloud security',
    icon: 'cloud',
    summary: 'Find and fix misconfigurations, lock down access and protect your data across AWS, Azure and Google Cloud.',
    solves: 'Misconfigurations and data exposure in the cloud.',
    seoTitle: 'Cloud security services for AWS, Azure and Google Cloud',
    description: 'Codea cloud security services find misconfigurations and secure AWS, Azure and Google Cloud with secure architecture, IAM, segmentation, Zero Trust, backup and ransomware protection.',
    title: 'Cloud security for AWS, Azure and Google Cloud',
    lead: 'Remove misconfigurations, protect sensitive data and keep control of your whole cloud environment. We assess, harden and monitor your cloud so it stays secure as it grows.',
    cta: 'Request a cloud security assessment',
    screen: {
      url: 'Cloud security · posture review',
      title: 'Cloud posture',
      meta: 'AWS and Azure · 6 accounts',
      kpis: [
        { label: 'Misconfigurations', value: '23', note: '9 fixed' },
        { label: 'Public resources', value: '2', note: 'Review', down: true },
        { label: 'MFA coverage', value: '94%', note: 'Target 100%' },
      ],
      head: ['Finding', 'Platform', 'Severity', 'Status'],
      rows: [
        ['Storage bucket publicly readable', 'AWS', 'High', 'ok:Fixed'],
        ['Root account used for daily work', 'AWS', 'High', 'info:In progress'],
        ['Open management port (3389)', 'Azure', 'Medium', 'ok:Fixed'],
        ['Backups not tested for restore', 'Azure', 'Medium', 'warn:Open'],
      ],
    },
    intro: {
      problem: 'Moving to the cloud speeds up how you build and scale, but it brings new risks, above all misconfigurations and exposed data. Your provider secures the platform; securing what you build on it is your job. We help you do it.',
      whatTitle: 'What is cloud security?',
      what: 'Cloud security is the set of practices and controls that protect your cloud systems, data and infrastructure. It means finding weaknesses early, enforcing the right controls and protecting your business against disruption.',
    },
    scope: {
      title: 'Cloud security services',
      lead: 'From the first assessment to ongoing protection of your infrastructure and data.',
      items: [
        { icon: 'scan-search', title: 'Cloud security assessment', text: 'Your environment reviewed for risks, misconfigurations and control gaps.' },
        { icon: 'drafting-compass', title: 'Secure architecture design', text: 'Scalable cloud architecture built on industry standards and best practice.' },
        { icon: 'brick-wall', title: 'Firewalls and segmentation', text: 'Controls that block unauthorized access and isolate your environments.' },
        { icon: 'key-round', title: 'Identity and access (IAM)', text: 'Strict identity policies so only the right people reach critical resources.' },
        { icon: 'shield-check', title: 'Zero Trust', text: 'Every user and device verified before access is granted.' },
        { icon: 'database-backup', title: 'Backup and ransomware protection', text: 'Recovery plans that protect your data and keep the business running.' },
      ],
    },
    approach: [
      { title: 'Assess', text: 'We review your current posture and exposure.' },
      { title: 'Analyze', text: 'We find risks and configuration gaps.' },
      { title: 'Harden', text: 'We put layered protection in place.' },
      { title: 'Control access', text: 'We enforce strict identity and access policies.' },
      { title: 'Monitor', text: 'We watch for threats and keep your posture on track.' },
    ],
    deliverables: [
      { title: 'Cloud security assessment report', text: 'Where your cloud stands today.' },
      { title: 'Misconfiguration analysis', text: 'Each misconfiguration, its risk and its fix.' },
      { title: 'Risk and vulnerability report', text: 'Vulnerabilities ranked by severity.' },
      { title: 'Architecture recommendations', text: 'How to make your design more secure.' },
      { title: 'Remediation roadmap', text: 'A prioritized plan to close the gaps.' },
      { title: 'Backup and recovery strategy', text: 'How to recover quickly from an incident.' },
    ],
    stack: {
      id: 'platforms',
      nav: 'Platforms',
      title: 'Cloud platforms we secure',
      lead: 'Hands-on experience with the major cloud platforms, including multi-cloud setups.',
      items: [
        { name: 'AWS', text: 'Hardened configurations and continuous monitoring for Amazon Web Services.' },
        { name: 'Microsoft Azure', text: 'Protection for Azure applications, data and identities.' },
        { name: 'Google Cloud', text: 'Strong access controls and risk management for Google Cloud.' },
      ],
    },
    stages: {
      startups: { text: 'Cost-efficient controls and quick wins for cloud-first applications.', outcomes: ['Secure from the start', 'Spend focused where it matters', 'A foundation that scales with you'] },
      enterprises: { text: 'Multi-cloud governance and risk management for complex architectures.', outcomes: ['Better visibility across accounts', 'Stronger control of risk', 'Consistent security at scale'] },
    },
    // the shared responsibility model the old page mentions, as published by the major cloud providers
    responsibility: {
      models: [
        { id: 'iaas', short: 'IaaS', name: 'Infrastructure as a service', text: 'Virtual machines and networks, such as Amazon EC2, Azure Virtual Machines or Google Compute Engine. The provider runs the hardware; everything from the operating system up is yours to secure.' },
        { id: 'paas', short: 'PaaS', name: 'Platform as a service', text: 'Managed platforms such as app services and managed databases. The provider runs the operating system, and you share responsibility for applications and network controls.' },
        { id: 'saas', short: 'SaaS', name: 'Software as a service', text: 'Ready-made applications such as Microsoft 365. The provider runs the application, but your data, accounts and devices are still yours to protect.' },
      ],
      layers: [
        { label: 'Data', icon: 'database', owner: ['you', 'you', 'you'] },
        { label: 'Devices', icon: 'laptop', owner: ['you', 'you', 'you'] },
        { label: 'Accounts and identities', icon: 'key-round', owner: ['you', 'you', 'you'] },
        { label: 'Applications', icon: 'app-window', owner: ['you', 'shared', 'provider'] },
        { label: 'Network controls', icon: 'brick-wall', owner: ['you', 'shared', 'provider'] },
        { label: 'Operating systems', icon: 'server', owner: ['you', 'provider', 'provider'] },
        { label: 'Physical hosts, network and data centers', icon: 'building-2', owner: ['provider', 'provider', 'provider'] },
      ],
      help: 'Whichever model you use, we help you secure your side: identities and access, network controls, configuration and backups.',
    },
    models: [
      { title: 'One-time assessment', text: 'A posture review with prioritized fixes.' },
      { title: 'Hardening project', text: 'We assess and implement the fixes with you.' },
      { title: 'Secure design', text: 'Security built into a new cloud setup or migration.' },
      { title: 'Ongoing monitoring', text: 'Continuous posture monitoring, with our SOC if needed.' },
    ],
    faq: [
      { q: 'What are cloud security services?', a: 'Services that protect your cloud infrastructure, applications and data: assessing your setup, fixing misconfigurations, controlling access and monitoring for threats.' },
      { q: 'Is the cloud provider not responsible for security?', a: 'Partly. Under the shared responsibility model, the provider secures the underlying platform, but you are responsible for how you configure it, who has access and how your data is protected.' },
      { q: 'What are the most common cloud risks?', a: 'Misconfigurations, unauthorized access, insecure APIs and data breaches.' },
      { q: 'What is Zero Trust?', a: 'A security approach that verifies every user and device every time before granting access, instead of trusting anything inside the network by default.' },
      { q: 'How do you secure AWS, Azure and Google Cloud?', a: 'With identity and access management, encryption, network controls and monitoring, tailored to each platform and to your compliance requirements.' },
    ],
  },
];

export const service = (slug: string) => {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown cyber service: ${slug}`);
  return s;
};

/* ---------------------------------------------------------------- hub page */
export const hub = {
  credential: 'Our security team holds EC-Council certifications, including Certified Security Analyst (ECSA) and Associate CISO (AC|CISO).',
  approach: [
    { title: 'Assess', text: 'We find the risks and gaps across your systems and set a baseline.' },
    { title: 'Test', text: 'We simulate real attacks to check your defenses and controls.' },
    { title: 'Fix', text: 'We help you put the fixes and security controls in place.' },
    { title: 'Monitor', text: 'We watch your environment for new threats, around the clock.' },
    { title: 'Improve', text: 'We adapt your security as threats and requirements change.' },
  ],
  stages: {
    startups: { text: 'Security built for speed, growth and tight budgets. We make sure your product is secure at launch and your business is ready to grow.', outcomes: ['A secure, confident product launch', 'Less exposure to cyber threats', 'Faster compliance readiness'] },
    enterprises: { text: 'Advanced security for complex environments, with strong governance, full visibility and continuous protection.', outcomes: ['Strong governance and visibility', 'Real-time threat detection and response', 'Better compliance and risk management'] },
  },
  frameworks: [
    { name: 'ISO 27001', text: 'Information security management' },
    { name: 'NIST', text: 'Cyber risk management' },
    { name: 'OWASP', text: 'Web, API and mobile security' },
    { name: 'CVSS', text: 'Vulnerability severity scoring' },
    { name: 'MITRE ATT&CK', text: 'Real-world attacker techniques' },
  ],
  deliverables: ['Risk register of identified vulnerabilities', 'Attack surface map', 'Detailed assessment and test reports', 'Prioritized remediation roadmap', 'Compliance-ready documentation'],
  industries: [
    { icon: 'cloud', title: 'SaaS and technology', text: 'Protecting user data, uptime and platform integrity.' },
    { icon: 'landmark', title: 'Fintech and financial services', text: 'Securing financial systems and meeting regulatory requirements.' },
    { icon: 'heart-pulse', title: 'Healthcare', text: 'Safeguarding patient data and meeting data protection standards.' },
    { icon: 'shopping-cart', title: 'E-commerce and retail', text: 'Securing customer data and payment flows.' },
    { icon: 'rocket', title: 'Startups', text: 'Security foundations that scale as you grow.' },
  ],
  // "Why businesses choose Codea" on the old hub
  why: [
    { icon: 'target', title: 'Business-aligned', text: 'Security shaped around your specific risks and goals.' },
    { icon: 'trending-up', title: 'Scalable', text: 'Services that adapt as your business grows and changes.' },
    { icon: 'zap', title: 'Rapid deployment', text: 'Up and running with minimal disruption to day-to-day work.' },
    { icon: 'shield-check', title: 'Comprehensive', text: 'End-to-end protection for applications, infrastructure and data.' },
  ],
  models: [
    { title: 'One-time assessment', text: 'Find your vulnerabilities and get clear recommendations.' },
    { title: 'Project-based', text: 'A focused engagement for a specific need, such as a pen test or audit.' },
    { title: 'Managed services', text: 'Ongoing protection with 24/7 monitoring and response.' },
    { title: 'End-to-end', text: 'We manage your whole security lifecycle, from assessment to monitoring.' },
  ],
  faq: [
    { q: 'What cybersecurity services does Codea offer?', a: 'Penetration testing (VAPT), security assessments, managed SOC, SIEM, compliance support and cloud security, for startups and enterprises.' },
    { q: 'Where should we start?', a: 'Most organizations start with a security assessment or a penetration test to find out where they stand. We then help you fix what we find and decide whether ongoing monitoring makes sense.' },
    { q: 'Do startups need cybersecurity?', a: 'Yes. Building security in early protects customer trust, avoids costly fixes later and helps you pass the security reviews that larger customers and investors run.' },
    { q: 'How often should we test our security?', a: 'At least once a year, and after any major system change, release or deployment.' },
    { q: 'Is your security team certified?', a: 'Yes. Our security specialists hold EC-Council certifications, including Certified Security Analyst (ECSA) for penetration testing methodology and Associate CISO (AC|CISO) for security governance and program management.' },
    { q: 'Which industries do you work with?', a: 'Any organization that handles sensitive data, including SaaS and technology, fintech, healthcare, e-commerce and startups.' },
    { q: 'How much do your services cost?', a: 'It depends on what is in scope and how complex it is. Tell us what you need and we will send a quote.' },
  ],
};
