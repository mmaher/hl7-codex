'use strict';

/**
 * Seeds sample content for local development.
 * Idempotent: entries are matched by slug (or existence for single types) and skipped if present.
 *
 *   npm run seed            (inside the cms container: `make seed`)
 */

const { createStrapi, compileStrapi } = require('@strapi/strapi');

const p = (text) => ({ type: 'paragraph', children: [{ type: 'text', text }] });

const organizations = [
  { name: 'MITRE', slug: 'mitre', type: 'operating-committee', website: 'https://www.mitre.org' },
  { name: 'American Society of Clinical Oncology', slug: 'asco', type: 'operating-committee', website: 'https://www.asco.org' },
  { name: 'HL7 International', slug: 'hl7-international', type: 'partner', website: 'https://www.hl7.org' },
];

const people = [
  { name: 'Sample Leader', slug: 'sample-leader', role: 'Program Director', group: 'leadership', sortOrder: 1, org: 'hl7-international' },
  { name: 'Sample Steering Member', slug: 'sample-steering-member', role: 'Steering Committee Chair', group: 'steering-committee', sortOrder: 1, org: 'mitre' },
];

const useCases = [
  {
    title: 'Cancer Registry Reporting',
    slug: 'cancer-registry-reporting',
    stage: 'execution',
    sortOrder: 1,
    summary: 'Streamline reporting of cancer data from EHRs to central cancer registries using mCODE-based FHIR exchange.',
    body: [p('Sample content. Replace with the real use case description in the Strapi admin.')],
  },
  {
    title: 'Radiation Therapy Treatment Data',
    slug: 'radiation-therapy-treatment-data',
    stage: 'execution',
    sortOrder: 2,
    summary: 'Capture radiation therapy treatment summaries in a structured, interoperable way.',
    body: [p('Sample content.')],
  },
  {
    title: 'Genomics Data Exchange',
    slug: 'genomics-data-exchange',
    stage: 'planning',
    sortOrder: 3,
    summary: 'Improve access to and exchange of genomic test results across care settings.',
    body: [p('Sample content.')],
  },
  {
    title: 'Prior Authorization in Oncology',
    slug: 'prior-authorization-in-oncology',
    stage: 'discovery',
    sortOrder: 4,
    summary: 'Explore how FHIR-based prior authorization can reduce burden for oncology treatments.',
    body: [p('Sample content.')],
  },
];

const resources = [
  {
    title: 'mCODE Implementation Guide',
    slug: 'mcode-ig',
    type: 'implementation-guide',
    url: 'https://hl7.org/fhir/us/mcode/',
    summary: 'minimal Common Oncology Data Elements: the core data standard behind many CodeX use cases.',
    useCases: ['cancer-registry-reporting', 'radiation-therapy-treatment-data'],
  },
];

const posts = [
  {
    title: 'Welcome to the new CodeX website',
    slug: 'welcome-to-the-new-codex-website',
    publishedDate: '2026-12-01',
    category: 'announcement',
    featured: true,
    summary: 'A refreshed home for the CodeX FHIR Accelerator community, managed by the CodeX team.',
    body: [p('This is sample content seeded for local development. Edit or delete it in the Strapi admin.')],
  },
  {
    title: 'CodeX use cases move into execution',
    slug: 'codex-use-cases-move-into-execution',
    publishedDate: '2026-11-15',
    category: 'news',
    summary: 'Several CodeX use cases have progressed from planning into execution.',
    body: [p('Sample content.')],
  },
  {
    title: 'CodeX featured in HL7 newsletter',
    slug: 'codex-featured-in-hl7-newsletter',
    publishedDate: '2026-10-20',
    category: 'publication',
    summary: 'An external article highlighting CodeX community progress.',
    externalUrl: 'https://www.hl7.org',
    sourceLabel: 'HL7 International',
  },
];

async function upsertBySlug(strapi, uid, data) {
  const docs = strapi.documents(uid);
  const existing = await docs.findFirst({ filters: { slug: data.slug } });
  if (existing) return { doc: existing, created: false };
  const doc = await docs.create({ data, status: 'published' });
  return { doc, created: true };
}

async function seed(strapi) {
  const counts = {};
  const tally = (uid, created) => {
    counts[uid] = counts[uid] || { created: 0, skipped: 0 };
    counts[uid][created ? 'created' : 'skipped'] += 1;
  };

  const orgIds = {};
  for (const org of organizations) {
    const { doc, created } = await upsertBySlug(strapi, 'api::organization.organization', org);
    orgIds[org.slug] = doc.documentId;
    tally('organization', created);
  }

  for (const { org, ...person } of people) {
    const { created } = await upsertBySlug(strapi, 'api::person.person', {
      ...person,
      organization: orgIds[org] ? { connect: [orgIds[org]] } : undefined,
    });
    tally('person', created);
  }

  const useCaseIds = {};
  for (const uc of useCases) {
    const { doc, created } = await upsertBySlug(strapi, 'api::use-case.use-case', uc);
    useCaseIds[uc.slug] = doc.documentId;
    tally('use-case', created);
  }

  for (const { useCases: ucSlugs, ...resource } of resources) {
    const { created } = await upsertBySlug(strapi, 'api::resource.resource', {
      ...resource,
      useCases: { connect: ucSlugs.map((s) => useCaseIds[s]).filter(Boolean) },
    });
    tally('resource', created);
  }

  for (const post of posts) {
    const { created } = await upsertBySlug(strapi, 'api::post.post', post);
    tally('post', created);
  }

  const singles = [
    [
      'api::home-page.home-page',
      {
        heroTitle: 'CodeX: an HL7 FHIR Accelerator',
        heroSubtitle:
          'A member-driven community accelerating interoperable data modeling and exchange to improve patient care and research.',
        intro: [p('Sample homepage intro. Edit it in the Strapi admin under Content Manager → Home Page.')],
      },
    ],
    [
      'api::story-page.story-page',
      {
        title: 'Our Story',
        body: [p('Sample story content. Edit it in the Strapi admin under Content Manager → Story Page.')],
      },
    ],
  ];
  for (const [uid, data] of singles) {
    const docs = strapi.documents(uid);
    const existing = await docs.findFirst();
    if (!existing) await docs.create({ data, status: 'published' });
    tally(uid.split('.').pop(), !existing);
  }

  for (const [type, c] of Object.entries(counts)) {
    console.log(`  ${type.padEnd(14)} created ${c.created}, skipped ${c.skipped}`);
  }
}

async function main() {
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';
  console.log('Seeding sample content…');
  await seed(app);
  console.log('Done.');
  await app.destroy();
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
