import { defineApp } from '@strapi/strapi';
import type { Core } from '@strapi/strapi';

/**
 * Content types the public website may read without a token.
 * Collection types get find + findOne; single types get find.
 */
const PUBLIC_READ: Record<string, string[]> = {
  'api::post.post': ['find', 'findOne'],
  'api::use-case.use-case': ['find', 'findOne'],
  'api::person.person': ['find', 'findOne'],
  'api::organization.organization': ['find', 'findOne'],
  'api::resource.resource': ['find', 'findOne'],
  'api::home-page.home-page': ['find'],
  'api::story-page.story-page': ['find'],
};

async function grantPublicRead(strapi: Core.Strapi) {
  const publicRole = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!publicRole) return;

  const permissions = strapi.db.query('plugin::users-permissions.permission');
  for (const [uid, actions] of Object.entries(PUBLIC_READ)) {
    for (const action of actions) {
      const name = `${uid}.${action}`;
      const existing = await permissions.findOne({ where: { action: name, role: publicRole.id } });
      if (!existing) {
        await permissions.create({ data: { action: name, role: publicRole.id } });
        strapi.log.info(`Granted public permission: ${name}`);
      }
    }
  }
}

export default defineApp({
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await grantPublicRead(strapi);
  },
});
