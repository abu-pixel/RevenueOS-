export type WorkbenchTab = 'workflow' | 'agents' | 'crm' | 'commerce' | 'ebooks';

export interface SkillEntry {
  id: string;
  name: string;
  category:
    | 'Automation & DevOps'
    | 'AI & LLM Systems'
    | 'CRM & Sales'
    | 'Commerce & Growth'
    | 'Digital Products & Ops';
  tab: WorkbenchTab;
  deliverable: string;
}

export const ALL_SKILLS: SkillEntry[] = [
  // Automation & DevOps
  { id: 'zapier', name: 'Zapier', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Multi-step Zapier webhook & CRM trigger blueprints' },
  { id: 'make', name: 'Make.com', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Visual router scenarios with error-handling JSON' },
  { id: 'n8n', name: 'n8n', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Self-hosted n8n workflow JSON templates' },
  { id: 'api-integration', name: 'API Integration', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'REST/GraphQL webhook connectors & auth headers' },
  { id: 'instagram-api', name: 'Instagram API', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'DM keyword triggers & media metrics extraction' },
  { id: 'data-extraction', name: 'Data Extraction', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Structured lead & catalog parsers in Python/JSON' },
  { id: 'automated-workflow', name: 'Automated Workflow', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Zero-touch client onboarding & fulfillment flows' },
  { id: 'workflow-automation', name: 'Workflow Automation', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Cross-app event orchestration pipelines' },
  { id: 'server-setup', name: 'Server Setup', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Docker + reverse proxy provisioning scripts' },
  { id: 'deployment-automation', name: 'Deployment Automation', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'CI/CD zero-downtime rollout playbooks' },
  { id: 'business-process-automation', name: 'Business Process Automation', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'End-to-end back-office SOP automation' },
  { id: 'devops', name: 'DevOps', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Containerized runtime health & backup pipelines' },
  { id: 'supabase', name: 'Supabase', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'PostgreSQL lead tables & row-level webhook sync' },
  { id: 'whatsapp', name: 'WhatsApp', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Automated WhatsApp Cloud API follow-up flows' },
  { id: 'quickbooks-online', name: 'QuickBooks Online', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Automated invoice creation & payment reconciliation' },
  { id: 'automation', name: 'Automation', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Turnkey recurring revenue automation stack' },
  { id: 'jotform', name: 'Jotform Workflow & Automation', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Intake form to CRM & contract auto-generation' },
  { id: 'hubspot', name: 'HubSpot', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Deal stage webhooks & contact property enrichment' },
  { id: 'sap', name: 'SAP', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'ERP order & financial ledger sync connector' },
  { id: 'highlevel', name: 'HighLevel', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'White-label agency sub-account snapshot pipelines' },
  { id: 'python', name: 'Python', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Server-side ETL, scraping & API worker scripts' },
  { id: 'agency-os', name: 'Agency Operating System & AI Workflows', category: 'Automation & DevOps', tab: 'workflow', deliverable: 'Complete white-label operating kit for resale' },

  // AI & LLM Systems
  { id: 'artificial-intelligence', name: 'Artificial Intelligence', category: 'AI & LLM Systems', tab: 'agents', deliverable: 'Applied revenue intelligence & decision workflows' },
  { id: 'ai-agent-dev', name: 'AI Agent Development', category: 'AI & LLM Systems', tab: 'agents', deliverable: 'Tool-calling autonomous qualification agents' },
  { id: 'ai-automation', name: 'AI Automation', category: 'AI & LLM Systems', tab: 'agents', deliverable: 'LLM-routed classification, drafting & dispatch' },
  { id: 'ai-chatbot', name: 'AI Chatbot', category: 'AI & LLM Systems', tab: 'agents', deliverable: '24/7 website & WhatsApp lead conversion bot' },
  { id: 'ai-agents', name: 'AI Agents', category: 'AI & LLM Systems', tab: 'agents', deliverable: 'Multi-step research, outreach & support agents' },
  { id: 'chatbot-development', name: 'Chatbot Development', category: 'AI & LLM Systems', tab: 'agents', deliverable: 'Intent routing, memory & booking handoff specs' },
  { id: 'ai-systems', name: 'AI Systems & Automation', category: 'AI & LLM Systems', tab: 'agents', deliverable: 'Production prompt architecture & fallback rules' },
  { id: 'llm-api', name: 'LLM API Integration', category: 'AI & LLM Systems', tab: 'agents', deliverable: 'Unified JSON schema & streaming API adapters' },
  { id: 'chatgpt-api', name: 'ChatGPT API', category: 'AI & LLM Systems', tab: 'agents', deliverable: 'OpenAI-compatible structured function schemas' },
  { id: 'claude-api', name: 'Claude API', category: 'AI & LLM Systems', tab: 'agents', deliverable: 'Long-context XML prompt & tool-use templates' },
  { id: 'agentcore', name: 'AgentCore', category: 'AI & LLM Systems', tab: 'agents', deliverable: 'Managed enterprise agent runtime & memory spec' },
  { id: 'amazon-bedrock', name: 'Amazon Bedrock', category: 'AI & LLM Systems', tab: 'agents', deliverable: 'AWS Bedrock invocation & guardrail configuration' },
  { id: 'ai-model-integration', name: 'AI Model Integration', category: 'AI & LLM Systems', tab: 'agents', deliverable: 'Multi-provider model routing & cost controls' },

  // CRM & Sales
  { id: 'crm-automation', name: 'CRM Automation', category: 'CRM & Sales', tab: 'crm', deliverable: 'Automated pipeline progression & task assignment' },
  { id: 'ai-crm', name: 'AI-Powered CRM & Follow-Up Automation', category: 'CRM & Sales', tab: 'crm', deliverable: 'Context-aware follow-up drafts & reply triage' },
  { id: 'crm-lead-scoring', name: 'Customer Relationship Management (CRM) platform that integrates lead scoring with automated email sequences', category: 'CRM & Sales', tab: 'crm', deliverable: 'Live lead scoring workbench + email sequence engine' },
  { id: 'lead-generation', name: 'Lead Generation', category: 'CRM & Sales', tab: 'crm', deliverable: 'Multi-channel inbound & outbound prospect capture' },
  { id: 'sales', name: 'Sales', category: 'CRM & Sales', tab: 'crm', deliverable: 'Repeatable pipeline metrics & conversion cadence' },
  { id: 'cold-calling', name: 'Cold Calling', category: 'CRM & Sales', tab: 'crm', deliverable: 'Permission-based opener & gatekeeper scripts' },
  { id: 'outbound-sales', name: 'Outbound Sales', category: 'CRM & Sales', tab: 'crm', deliverable: 'Daily outbound sequences across email & phone' },
  { id: 'business-development', name: 'Business Development', category: 'CRM & Sales', tab: 'crm', deliverable: 'Account-based prospecting & strategic outreach' },
  { id: 'sales-biz-dev', name: 'Sales & Business Development', category: 'CRM & Sales', tab: 'crm', deliverable: 'Full-cycle revenue acquisition operating playbook' },
  { id: 'b2b-sales', name: 'B2B Sales', category: 'CRM & Sales', tab: 'crm', deliverable: 'Decision-maker ROI calculators & proposal flows' },
  { id: 'client-acquisition', name: 'Client Acquisition', category: 'CRM & Sales', tab: 'crm', deliverable: 'Low-friction self-serve & outbound buyer funnels' },
  { id: 'sales-negotiation', name: 'Sales Negotiation', category: 'CRM & Sales', tab: 'crm', deliverable: 'Value-anchoring & scope concession matrix' },
  { id: 'deal-closing', name: 'Deal Closing', category: 'CRM & Sales', tab: 'crm', deliverable: 'Trial-close & contract execution checklists' },
  { id: 'appointment-scheduling', name: 'Appointment Scheduling', category: 'CRM & Sales', tab: 'crm', deliverable: 'Automated calendar routing & reminder sequences' },
  { id: 'appointment-setting', name: 'Appointment Setting', category: 'CRM & Sales', tab: 'crm', deliverable: 'DM/email to booked-call qualification scripts' },
  { id: 'scheduling-funnel', name: 'Scheduling Funnel Optimization', category: 'CRM & Sales', tab: 'crm', deliverable: 'Show-rate uplift rules & pre-call qualification' },
  { id: 'high-ticket-closing', name: 'High-Ticket Closing', category: 'CRM & Sales', tab: 'crm', deliverable: 'Discovery-to-close call framework for $3k+ offers' },
  { id: 'sales-management', name: 'Sales Management', category: 'CRM & Sales', tab: 'crm', deliverable: 'Pipeline velocity tracking & quota dashboards' },
  { id: 'sales-development', name: 'Sales Development', category: 'CRM & Sales', tab: 'crm', deliverable: 'SDR daily cadence & qualification scorecards' },
  { id: 'telemarketing', name: 'Telemarketing', category: 'CRM & Sales', tab: 'crm', deliverable: 'High-volume callback & reactivation call trees' },
  { id: 'cold-email', name: 'Cold Email', category: 'CRM & Sales', tab: 'crm', deliverable: '3-touch deliverability-safe cold email sequences' },

  // Commerce & Growth
  { id: 'shopify', name: 'Shopify', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Storefront automation & webhook order handlers' },
  { id: 'shopify-apps', name: 'Shopify Apps', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Embedded review & upsell app configuration kit' },
  { id: 'shopify-reviews', name: 'Shopify product review integration', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Schema-rich verified buyer review widget' },
  { id: 'woocommerce', name: 'WooCommerce', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'REST API order hooks & cart recovery flows' },
  { id: 'wordpress', name: 'WordPress', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Conversion landing templates & webhook plugins' },
  { id: 'ecommerce-web-dev', name: 'Ecommerce Website Development', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'High-converting storefront architecture checklist' },
  { id: 'ecommerce-reviews', name: 'E-commerce Product Reviews & Ratings', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Star-rating rich snippets & UGC display blocks' },
  { id: 'google-review', name: 'Google Review', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Automated 5-star Google Business review routing' },
  { id: 'ecommerce-review-gen', name: 'E-commerce review generation', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Multi-channel post-delivery review requests' },
  { id: 'post-purchase-auto', name: 'Post-purchase automation', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Delivery-triggered review & repeat-order flows' },
  { id: 'review-cro', name: 'Review conversion optimization', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'A/B tested incentive & timing uplift calculator' },
  { id: 'reputation-mgmt', name: 'Reputation Management', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Private feedback triage & public response templates' },
  { id: 'product-reviews-services', name: 'Product Reviews Services', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Productized monthly review-engine service kit' },
  { id: 'facebook', name: 'Facebook', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Retargeting creative specs & lead-form sync' },
  { id: 'fb-business-manager', name: 'Facebook Business Manager', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Pixel/CAPI event setup & ad account hierarchy' },
  { id: 'social-media-marketing', name: 'Social Media Marketing', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Omnichannel content calendar & funnel mapping' },
  { id: 'instagram-marketing', name: 'Instagram Marketing', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Reels-to-DM lead capture & bio funnel blueprint' },
  { id: 'instagram-auto', name: 'Instagram Marketing Automation', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Comment-to-DM checkout link delivery flow' },
  { id: 'marketing-strategy', name: 'Marketing Strategy', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Full-funnel CAC/LTV acquisition roadmap' },
  { id: 'seo', name: 'Search Engine Optimization', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Product schema, intent clusters & review SEO' },
  { id: 'internet-marketing', name: 'Internet Marketing', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Search, social & email traffic compounding model' },
  { id: 'b2b-marketing', name: 'B2B Marketing', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Lead magnet to booked-demo demand engine' },
  { id: 'digital-marketing', name: 'Digital Marketing', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Paid + organic acquisition KPI framework' },
  { id: 'digital-marketing-strategy', name: 'Digital Marketing Strategy', category: 'Commerce & Growth', tab: 'commerce', deliverable: '90-day digital product launch blueprint' },
  { id: 'ecommerce-marketing', name: 'Ecommerce Marketing', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'AOV expansion, cart recovery & retention flows' },
  { id: 'marketing-automation', name: 'Marketing Automation', category: 'Commerce & Growth', tab: 'commerce', deliverable: 'Behavior-triggered lifecycle email & SMS journeys' },

  // Digital Products & Ops
  { id: 'graphic-design', name: 'Graphic Design', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Editorial grid systems & cover art direction' },
  { id: 'ebook', name: 'Ebook', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Ready-to-sell digital book & lead-magnet asset' },
  { id: 'ebook-design', name: 'Ebook Design', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Clean typographic interior & cover templates' },
  { id: 'epub', name: 'EPUB', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Instant standards-compliant .epub binary export' },
  { id: 'canva', name: 'Canva', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Canva-ready dimensions, font pairings & color specs' },
  { id: 'copywriting', name: 'Copywriting', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Direct-response sales page & launch copy' },
  { id: 'content-creation', name: 'Content Creation', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'AI-assisted multi-format editorial production' },
  { id: 'market-research', name: 'Market Research', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Competitor gap & buyer willingness-to-pay audit' },
  { id: 'product-research', name: 'Product Research', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Winning niche & digital SKU validation matrix' },
  { id: 'partnership-development', name: 'Partnership Development', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Affiliate & white-label reseller revenue split kit' },
  { id: 'business-management', name: 'Business Management', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Weekly operating cadence & vendor governance' },
  { id: 'business-operations', name: 'Business Operations', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Zero-touch digital fulfillment & SOP ledger' },
  { id: 'financial-management', name: 'Financial Management', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Unit economics, margin & QuickBooks forecast model' },
  { id: 'business-planning', name: 'Business Planning & Strategy', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Quarterly digital product scaling roadmap' },
  { id: 'fashion-beauty', name: 'Fashion & Beauty', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Turnkey Fashion & Beauty brand & IG sales module' },
  { id: 'health-wellness', name: 'Health & Wellness', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Turnkey Health & Wellness retention & review module' },
  { id: 'personal-dev', name: 'Personal Development training modules', category: 'Digital Products & Ops', tab: 'ebooks', deliverable: 'Ready-to-sell Personal Development EPUB & course kit' },
];

export interface WorkflowBlueprint {
  id: string;
  title: string;
  summary: string;
  trigger: string;
  platforms: Array<'n8n' | 'Make.com' | 'Zapier' | 'Python'>;
  tags: string[];
  nodes: Array<{
    step: string;
    system: string;
    action: string;
    latencyMs: number;
  }>;
  samplePayload: Record<string, string | number | boolean>;
  pythonScript: string;
}

export const WORKFLOW_BLUEPRINTS: WorkflowBlueprint[] = [
  {
    id: 'ig-supabase-whatsapp',
    title: 'Instagram API Lead Capture to Supabase & WhatsApp',
    summary: 'Extracts keyword DM & comment intent via Instagram API, stores enriched records in Supabase, and triggers instant WhatsApp + HighLevel booking follow-up.',
    trigger: 'Webhook: Instagram Graph DM / Comment Event',
    platforms: ['n8n', 'Make.com', 'Zapier', 'Python'],
    tags: ['Instagram API', 'Data Extraction', 'Supabase', 'WhatsApp', 'HighLevel', 'Automated Workflow'],
    nodes: [
      { step: '01', system: 'Instagram API', action: 'Capture comment/DM keyword & extract profile handle', latencyMs: 140 },
      { step: '02', system: 'Python Data Extraction', action: 'Normalize bio link, niche vertical & intent score', latencyMs: 210 },
      { step: '03', system: 'Supabase', action: 'Upsert qualified lead record into crm_leads table', latencyMs: 85 },
      { step: '04', system: 'WhatsApp Cloud API', action: 'Dispatch personalized checkout / booking link', latencyMs: 320 },
      { step: '05', system: 'HighLevel / HubSpot', action: 'Advance pipeline stage to Qualified & log touchpoint', latencyMs: 190 },
    ],
    samplePayload: {
      source: 'instagram_api',
      handle: '@studio.lumiere',
      keyword: 'BLUEPRINT',
      lead_score: 88,
      crm_target: 'HighLevel + Supabase',
      whatsapp_dispatched: true,
    },
    pythonScript: `import os, requests

def sync_instagram_lead(payload: dict) -> dict:
    """Extract Instagram API event, score lead, upsert to Supabase & trigger WhatsApp."""
    handle = payload.get("username", "")
    keyword = payload.get("text", "").upper()
    score = 90 if "BLUEPRINT" in keyword or "PRICE" in keyword else 65

    supabase_res = requests.post(
        f"{os.environ['SUPABASE_URL']}/rest/v1/crm_leads",
        headers={
            "apikey": os.environ["SUPABASE_SERVICE_KEY"],
            "Content-Type": "application/json",
            "Prefer": "resolution=merge-duplicates",
        },
        json={"handle": handle, "lead_score": score, "source": "instagram_api"},
        timeout=10,
    )
    supabase_res.raise_for_status()
    return {"status": "synced", "handle": handle, "score": score}`,
  },
  {
    id: 'jotform-hubspot-qbo-sap',
    title: 'Jotform Onboarding to HubSpot, QuickBooks Online & SAP',
    summary: 'Automates B2B client intake from Jotform into HubSpot deals, generates QuickBooks Online invoices, and posts ERP journal entries to SAP.',
    trigger: 'Webhook: Jotform Payment & Onboarding Submission',
    platforms: ['Make.com', 'n8n', 'Zapier', 'Python'],
    tags: ['Jotform Workflow & Automation', 'HubSpot', 'QuickBooks Online', 'SAP', 'Business Process Automation'],
    nodes: [
      { step: '01', system: 'Jotform Workflow & Automation', action: 'Validate signed SLA & parse company tax metadata', latencyMs: 160 },
      { step: '02', system: 'HubSpot', action: 'Create Company + Deal marked Closed-Won', latencyMs: 240 },
      { step: '03', system: 'QuickBooks Online', action: 'Generate recurring invoice & send payment receipt', latencyMs: 410 },
      { step: '04', system: 'SAP ERP API', action: 'Post revenue recognition ledger entry via OData', latencyMs: 490 },
    ],
    samplePayload: {
      form_id: 'jf_agency_retainer_2026',
      client: 'Nordic Botanicals GmbH',
      deal_value_usd: 3500,
      quickbooks_invoice_id: 'INV-4092',
      sap_ledger_posted: true,
    },
    pythonScript: `import os, requests

def reconcile_onboarding(submission: dict) -> dict:
    """Sync Jotform onboarding to HubSpot, QuickBooks Online, and SAP OData."""
    amount = float(submission["package_amount"])
    company = submission["company_name"]
    # 1. Create QuickBooks Online Invoice
    qbo_payload = {"CustomerRef": {"name": company}, "Line": [{"Amount": amount, "DetailType": "SalesItemLineDetail"}]}
    # 2. Mirror to SAP Business One / OData
    sap_entry = {"CardName": company, "DocTotal": amount, "Reference": "RevenueOS-Auto"}
    return {"company": company, "qbo_queued": qbo_payload, "sap_entry": sap_entry}`,
  },
  {
    id: 'devops-server-deploy',
    title: 'Server Setup, DevOps & Zero-Downtime Deployment Automation',
    summary: 'Automated Ubuntu VPS provisioning, Docker Compose setup for n8n + Supabase workers, SSL certification, and automated release pipelines.',
    trigger: 'Git Push / CLI Provisioning Hook',
    platforms: ['Python', 'n8n', 'Make.com', 'Zapier'],
    tags: ['Server Setup', 'Deployment Automation', 'DevOps', 'Python', 'API Integration', 'Workflow Automation'],
    nodes: [
      { step: '01', system: 'Server Setup (Ubuntu)', action: 'Harden SSH, UFW firewall & install Docker Engine', latencyMs: 520 },
      { step: '02', system: 'DevOps Reverse Proxy', action: 'Configure Caddy/Nginx TLS + port 3000 upstream', latencyMs: 180 },
      { step: '03', system: 'Deployment Automation', action: 'Pull container image, run healthcheck & swap traffic', latencyMs: 390 },
      { step: '04', system: 'Monitoring Webhook', action: 'Notify WhatsApp & log release hash to Supabase', latencyMs: 110 },
    ],
    samplePayload: {
      host: 'prod-eu-west-01.internal',
      runtime: 'docker-compose + node22',
      tls_issuer: 'LetsEncrypt',
      zero_downtime_swap: true,
      backup_verified: true,
    },
    pythonScript: `import subprocess

COMMANDS = [
    "ufw allow OpenSSH && ufw allow 80,443/tcp && ufw --force enable",
    "docker compose -f docker-compose.prod.yml pull",
    "docker compose -f docker-compose.prod.yml up -d --remove-orphans",
]

def run_deployment():
    for cmd in COMMANDS:
        subprocess.run(cmd, shell=True, check=True)
    return {"deployed": True}`,
  },
];

export interface CrmLead {
  id: string;
  company: string;
  contact: string;
  email: string;
  channel: 'Cold Email' | 'Instagram API' | 'Cold Calling' | 'WordPress Funnel' | 'Referral';
  niche: 'Fashion & Beauty' | 'Health & Wellness' | 'Personal Development' | 'B2B SaaS' | 'Shopify / WooCommerce';
  dealValue: number;
  budgetFit: number; // 1-10
  engagementSignals: number; // 1-10
  urgency: number; // 1-10
  stage: 'New Lead' | 'Sequence Active' | 'Appointment Set' | 'Negotiation' | 'Closed Won';
  nextTouch: string;
}

export const INITIAL_CRM_LEADS: CrmLead[] = [
  {
    id: 'ld-101',
    company: 'Atelier Solis Skincare',
    contact: 'Camille Laurent',
    email: 'camille@ateliersolis.com',
    channel: 'Instagram API',
    niche: 'Fashion & Beauty',
    dealValue: 4200,
    budgetFit: 9,
    engagementSignals: 9,
    urgency: 8,
    stage: 'Appointment Set',
    nextTouch: 'High-ticket discovery call — Thu 10:30',
  },
  {
    id: 'ld-102',
    company: 'Verve Functional Nutrition',
    contact: 'Marcus Vance',
    email: 'mvance@vervenutrition.co',
    channel: 'Cold Email',
    niche: 'Health & Wellness',
    dealValue: 3500,
    budgetFit: 8,
    engagementSignals: 7,
    urgency: 8,
    stage: 'Sequence Active',
    nextTouch: 'Automated sequence step 2 + WhatsApp nudge',
  },
  {
    id: 'ld-103',
    company: 'Apex Executive Coaching',
    contact: 'Elena Rostova',
    email: 'elena@apexexec.io',
    channel: 'Cold Calling',
    niche: 'Personal Development',
    dealValue: 6800,
    budgetFit: 10,
    engagementSignals: 8,
    urgency: 9,
    stage: 'Negotiation',
    nextTouch: 'Send white-label agency license agreement',
  },
  {
    id: 'ld-104',
    company: 'Kanso Home Goods',
    contact: 'David Park',
    email: 'david@kansohome.shop',
    channel: 'WordPress Funnel',
    niche: 'Shopify / WooCommerce',
    dealValue: 2400,
    budgetFit: 7,
    engagementSignals: 6,
    urgency: 7,
    stage: 'New Lead',
    nextTouch: 'Trigger Post-Purchase Review audit email',
  },
];

export interface EbookModule {
  id: 'fashion' | 'wellness' | 'personal';
  vertical: 'Fashion & Beauty' | 'Health & Wellness' | 'Personal Development training modules';
  title: string;
  subtitle: string;
  author: string;
  coverImage: string;
  priceUsd: number;
  canvaSpec: string;
  chapters: Array<{
    number: string;
    heading: string;
    body: string;
  }>;
}

export const EBOOK_MODULES: EbookModule[] = [
  {
    id: 'fashion',
    vertical: 'Fashion & Beauty',
    title: 'The Automated Luxury Lookbook & Commerce Engine',
    subtitle: 'Fashion & Beauty E-Commerce Scaling, Instagram Automation & Post-Purchase Review Systems',
    author: 'RevenueOS Editorial Lab',
    coverImage: '/src/assets/images/ebook_fashion_beauty_1796732131319.jpg',
    priceUsd: 149,
    canvaSpec: 'Canva US Letter + 1600x2560px EPUB Cover · Serif + Geometric Sans · Warm Travertine Palette',
    chapters: [
      {
        number: 'Chapter 01',
        heading: 'Product Research & Brand Positioning in Fashion & Beauty',
        body: 'High-margin beauty and apparel brands avoid price wars by bundling physical SKUs with digital styling guides. Use Instagram API comment triggers to capture intent directly from editorial Reels and route buyers into automated Shopify checkout links.',
      },
      {
        number: 'Chapter 02',
        heading: 'Post-Purchase Automation & Verified Photo Reviews',
        body: 'Fourteen days after delivery, trigger a WhatsApp and email review flow. Route five-star ratings to Google Review and Shopify product review blocks to lift organic Search Engine Optimization and product page conversion rates.',
      },
    ],
  },
  {
    id: 'wellness',
    vertical: 'Health & Wellness',
    title: 'Recurring Wellness Funnels & Automated Retention',
    subtitle: 'Health & Wellness Digital Product Packaging, Appointment Setting & Subscription Growth',
    author: 'RevenueOS Editorial Lab',
    coverImage: '/src/assets/images/ebook_health_wellness_1796732131278.jpg',
    priceUsd: 179,
    canvaSpec: 'Canva 6x9in Workbook + EPUB 3.0 Reflowable · Alabaster Stone Palette · Tabular Tracking Sheets',
    chapters: [
      {
        number: 'Chapter 01',
        heading: 'Converting One-Time Buyers into Recurring Members',
        body: 'Combine WooCommerce or Shopify supplement orders with a digital habit-tracker Ebook. Automated CRM follow-up sequences educate customers during week two, driving 38% higher subscription renewal without manual coaching hours.',
      },
      {
        number: 'Chapter 02',
        heading: 'Reputation Management & Compliant Review Generation',
        body: 'Collect private satisfaction scores before requesting public Google Reviews. Sync customer feedback into Supabase and HubSpot so support resolves shipping issues before they reach public rating feeds.',
      },
    ],
  },
  {
    id: 'personal',
    vertical: 'Personal Development training modules',
    title: 'Executive Operations & High-Ticket Training Systems',
    subtitle: 'Personal Development Training Modules, Automated Webinars & Partnership Licensing',
    author: 'RevenueOS Editorial Lab',
    coverImage: '/src/assets/images/ebook_personal_dev_1796732131916.jpg',
    priceUsd: 249,
    canvaSpec: 'Canva Executive Hardcover + EPUB 3.0 + Slide Deck Kit · Slate & Cobalt Architectural Grid',
    chapters: [
      {
        number: 'Chapter 01',
        heading: 'Packaging Knowledge into Self-Serve Digital Assets',
        body: 'Transform coaching frameworks into structured EPUB workbooks, Canva worksheet templates, and automated email onboarding sequences. Buyers purchase 24/7 with automated QuickBooks Online invoicing and instant file delivery.',
      },
      {
        number: 'Chapter 02',
        heading: 'High-Ticket Closing & Partnership Distribution',
        body: 'Layer a scheduling funnel behind your digital book for buyers seeking hands-on implementation. Use lead scoring to route qualified executives straight to appointment setting while licensing the training modules to partner agencies.',
      },
    ],
  },
];
