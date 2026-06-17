import { v } from 'convex/values';
import { mutation, query } from './_generated/server';
import { requireIdentity } from './auth';

const characterFields = {
  name: v.string(),
  imageUrl: v.optional(v.string()),
  race: v.string(),
  gender: v.string(),
  characterClass: v.string(),
  level: v.number(),
  strengthScore: v.number(),
  dexterityScore: v.number(),
  constitutionScore: v.number(),
  intelligenceScore: v.number(),
  wisdomScore: v.number(),
  charismaScore: v.number(),
};

export const listMine = query({
  args: {},
  handler: async ctx => {
    const identity = await requireIdentity(ctx);
    return ctx.db
      .query('characters')
      .withIndex('by_owner', q => q.eq('ownerId', identity.subject))
      .collect();
  },
});

export const getMine = query({
  args: { id: v.id('characters') },
  handler: async (ctx, { id }) => {
    const identity = await requireIdentity(ctx);
    const character = await ctx.db.get(id);

    if (!character || character.ownerId !== identity.subject) {
      return null;
    }

    return character;
  },
});

export const create = mutation({
  args: characterFields,
  handler: async (ctx, args) => {
    const identity = await requireIdentity(ctx);
    return ctx.db.insert('characters', {
      ownerId: identity.subject,
      ...args,
      imageUrl: args.imageUrl || undefined,
      speed: 30,
    });
  },
});

export const getCampaignHighlight = query({
  args: { characterId: v.id('characters') },
  handler: async (ctx, { characterId }) => {
    const identity = await requireIdentity(ctx);
    const character = await ctx.db.get(characterId);

    if (!character || character.ownerId !== identity.subject) {
      return null;
    }

    if (!character.campaignId) {
      return null;
    }

    const campaign = await ctx.db.get(character.campaignId);
    return campaign?.highlightedField ?? null;
  },
});
