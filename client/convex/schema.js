import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  campaigns: defineTable({
    ownerId: v.string(),
    name: v.string(),
    joinCode: v.optional(v.string()),
    highlightedField: v.optional(v.union(v.string(), v.number())),
  }).index('by_owner', ['ownerId']),
  characters: defineTable({
    ownerId: v.string(),
    campaignId: v.optional(v.id('campaigns')),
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
    speed: v.number(),
    hitPointMax: v.optional(v.number()),
    currentHp: v.optional(v.number()),
  })
    .index('by_owner', ['ownerId'])
    .index('by_campaign', ['campaignId']),
});
