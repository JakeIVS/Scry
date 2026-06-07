import { v } from 'convex/values';
import { mutation, query } from './_generated/server';
import { requireIdentity } from './auth';

export const listMine = query({
  args: {},
  handler: async ctx => {
    const identity = await requireIdentity(ctx);
    const campaigns = await ctx.db
      .query('campaigns')
      .withIndex('by_owner', q => q.eq('ownerId', identity.subject))
      .collect();

    return Promise.all(
      campaigns.map(async campaign => ({
        ...campaign,
        characterCount: (
          await ctx.db
            .query('characters')
            .withIndex('by_campaign', q => q.eq('campaignId', campaign._id))
            .collect()
        ).length,
      })),
    );
  },
});

export const getMine = query({
  args: { id: v.id('campaigns') },
  handler: async (ctx, { id }) => {
    const identity = await requireIdentity(ctx);
    const campaign = await ctx.db.get(id);

    if (!campaign || campaign.ownerId !== identity.subject) {
      return null;
    }

    return campaign;
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    joinCode: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await requireIdentity(ctx);
    return ctx.db.insert('campaigns', {
      ownerId: identity.subject,
      name: args.name,
      joinCode: args.joinCode || undefined,
    });
  },
});

export const remove = mutation({
  args: { id: v.id('campaigns') },
  handler: async (ctx, { id }) => {
    const identity = await requireIdentity(ctx);
    const campaign = await ctx.db.get(id);

    if (!campaign || campaign.ownerId !== identity.subject) {
      throw new Error('Campaign not found');
    }

    const characters = await ctx.db
      .query('characters')
      .withIndex('by_campaign', q => q.eq('campaignId', id))
      .collect();

    await Promise.all(
      characters.map(character =>
        ctx.db.patch(character._id, { campaignId: undefined }),
      ),
    );
    await ctx.db.delete(id);
  },
});

export const setHighlightedField = mutation({
  args: {
    id: v.id('campaigns'),
    field: v.optional(v.union(v.string(), v.number())),
  },
  handler: async (ctx, { id, field }) => {
    const identity = await requireIdentity(ctx);
    const campaign = await ctx.db.get(id);

    if (!campaign || campaign.ownerId !== identity.subject) {
      throw new Error('Campaign not found');
    }

    await ctx.db.patch(id, { highlightedField: field });
  },
});
