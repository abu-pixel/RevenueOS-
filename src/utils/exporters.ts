import JSZip from 'jszip';
import {
  ALL_SKILLS,
  WORKFLOW_BLUEPRINTS,
  type EbookModule,
} from '../data/skillsCatalog';

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadTextFile(filename: string, content: string, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  triggerDownload(blob, filename);
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function downloadEpubFile(module: EbookModule): Promise<void> {
  const zip = new JSZip();
  // EPUB spec requires uncompressed mimetype as first entry
  zip.file('mimetype', 'application/epub+zip', { compression: 'STORE' });

  zip.file(
    'META-INF/container.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`
  );

  const chapterItems = module.chapters
    .map(
      (_ch, idx) =>
        `<item id="chap${idx + 1}" href="chapter${idx + 1}.xhtml" media-type="application/xhtml+xml"/>`
    )
    .join('\n    ');

  const spineItems = module.chapters
    .map((_ch, idx) => `<itemref idref="chap${idx + 1}"/>`)
    .join('\n    ');

  zip.file(
    'OEBPS/content.opf',
    `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="bookid">urn:uuid:revenueos-${module.id}-2026</dc:identifier>
    <dc:title>${escapeXml(module.title)}</dc:title>
    <dc:creator>${escapeXml(module.author)}</dc:creator>
    <dc:language>en</dc:language>
    <meta property="dcterms:modified">2026-12-08T00:00:00Z</meta>
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
    ${chapterItems}
  </manifest>
  <spine>
    ${spineItems}
  </spine>
</package>`
  );

  const navLinks = module.chapters
    .map(
      (ch, idx) =>
        `<li><a href="chapter${idx + 1}.xhtml">${escapeXml(ch.number)}: ${escapeXml(ch.heading)}</a></li>`
    )
    .join('\n        ');

  zip.file(
    'OEBPS/nav.xhtml',
    `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops">
<head><title>${escapeXml(module.title)}</title></head>
<body>
  <nav epub:type="toc">
    <h1>${escapeXml(module.title)}</h1>
    <ol>
      ${navLinks}
    </ol>
  </nav>
</body>
</html>`
  );

  module.chapters.forEach((ch, idx) => {
    zip.file(
      `OEBPS/chapter${idx + 1}.xhtml`,
      `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <title>${escapeXml(ch.heading)}</title>
  <style>
    body { font-family: Georgia, serif; line-height: 1.65; margin: 2em; color: #0f172a; }
    h2 { font-size: 0.9em; text-transform: uppercase; letter-spacing: 0.08em; color: #475569; }
    h1 { font-size: 1.6em; margin-bottom: 1em; }
  </style>
</head>
<body>
  <h2>${escapeXml(ch.number)}</h2>
  <h1>${escapeXml(ch.heading)}</h1>
  <p>${escapeXml(ch.body)}</p>
</body>
</html>`
    );
  });

  const blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/epub+zip' });
  const slug = module.id === 'personal' ? 'personal-development-training' : `${module.id}-playbook`;
  triggerDownload(blob, `${slug}.epub`);
}

export async function downloadTurnkeyProductBundle(brandName: string): Promise<void> {
  const zip = new JSZip();
  const safeBrand = brandName.trim() || 'RevenueOS';

  zip.file(
    'README.md',
    `# ${safeBrand} — Turnkey Agency & Commerce Operating System\n\nIncludes:\n- n8n, Make.com & Zapier Workflow JSONs\n- Python ETL & DevOps Deployment Scripts\n- AI Agent & LLM API Configs (ChatGPT API, Claude API, Amazon Bedrock, AgentCore)\n- CRM Lead Scoring & Outbound Sales Playbooks\n- Shopify & WooCommerce Post-Purchase Review Widgets\n- Complete Skill Coverage (${ALL_SKILLS.length} capabilities)\n`
  );

  WORKFLOW_BLUEPRINTS.forEach((wf) => {
    zip.file(
      `workflows/${wf.id}.json`,
      JSON.stringify(
        {
          brand: safeBrand,
          name: wf.title,
          trigger: wf.trigger,
          platforms: wf.platforms,
          nodes: wf.nodes,
          samplePayload: wf.samplePayload,
        },
        null,
        2
      )
    );
    zip.file(`python/${wf.id}.py`, wf.pythonScript);
  });

  zip.file(
    'ai-agents/agentcore-bedrock-config.json',
    JSON.stringify(
      {
        brand: safeBrand,
        providers: ['ChatGPT API', 'Claude API', 'Amazon Bedrock', 'AgentCore'],
        roles: ['AI Lead Qualification Chatbot', 'AI-Powered CRM Follow-Up Agent', 'Post-Purchase Review Concierge'],
        webhooks: ['HighLevel', 'HubSpot', 'Supabase', 'WhatsApp', 'QuickBooks Online', 'SAP'],
      },
      null,
      2
    )
  );

  zip.file(
    'sales/outbound-and-closing-playbook.md',
    `# ${safeBrand} Outbound Sales, Cold Calling & High-Ticket Closing Kit\n\n## Cold Email Sequence (3-Touch)\n1. Triggered observation + 1-sentence ROI proof.\n2. Case study breakdown + self-serve demo link.\n3. Breakup + direct calendar scheduling link.\n\n## Cold Calling & Telemarketing Opener\n"Hi [Name], calling from ${safeBrand}—saw your Shopify store is doing strong volume but only showing 18 Google Reviews. Takes 20 seconds to explain how we automate post-purchase reviews—can I share how?"\n\n## High-Ticket Closing & Sales Negotiation Matrix\n- Anchor value against 12-month LTV uplift.\n- Offer 2 payment terms (Single Pay License vs. Quarterly Retainer).\n`
  );

  zip.file(
    'skills-manifest.json',
    JSON.stringify(ALL_SKILLS, null, 2)
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  const slug = safeBrand.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  triggerDownload(blob, `${slug}-turnkey-digital-product-kit.zip`);
}
