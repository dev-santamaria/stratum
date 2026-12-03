/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: DRIZZLE RELATIONAL GRAPH (`relations.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Declares all bidirectional Drizzle `relations(...)` across all 14 table
 *   modules so Hono routes can use type-safe relational queries (`db.query.*`)
 *   with nested `.with({ ... })` joins.
 *
 * WHY WE KEEP RELATIONS IN A DEDICATED FILE:
 *   Centralizing relations eliminates circular module imports between table
 *   files while guaranteeing every multi-FK pair uses an explicit `relationName`
 *   (e.g. `dealRoomHost` vs `dealRoomPartner`, `escrowBuyer` vs `escrowSeller`).
 * ============================================================================
 */

import { relations } from "drizzle-orm";
import { namingSeries, documentStatusLogs } from "./documents";
import {
  currencies,
  countries,
  regions,
  tradeCorridors,
  tradeCorridorCountries,
  regulatoryJurisdictions,
} from "./geo";
import {
  users,
  sessions,
  accounts,
  organizations,
  members,
  invitations,
  apiKeys,
  auditLogs,
} from "./core";
import {
  roles,
  permissions,
  rolePermissions,
  userRoleAssignments,
  permissionOverrides,
} from "./rbac";
import {
  panels,
  respondents,
  respondentRewardTransactions,
  researchProjects,
  surveys,
  surveyQuotas,
  surveyInvitations,
  questions,
  surveyResponses,
  surveyAnswers,
  mediaAttachments,
  qualitativeSessions,
  syntheticRuns,
} from "./research";
import { pollSeries, polls, pollOptions, pollVotes } from "./polls";
import {
  graphNodes,
  graphEdges,
  marketSignals,
  marketInsights,
} from "./intelligence-graph";
import {
  dealOpportunities,
  distributorProfiles,
  matches,
  dealRooms,
  dealRoomParticipants,
  dealDocuments,
  dealRoomMessages,
} from "./intermediation";
import {
  fieldAgents,
  fieldCampaigns,
  fieldCampaignAssignments,
  fieldSubmissions,
  fieldQualityAudits,
} from "./field-force";
import {
  editorialAuthors,
  contentCategories,
  tags,
  blogPosts,
  blogPostTags,
  blogComments,
  blogReactions,
  researchReports,
  researchBriefs,
  newsletterSubscribers,
} from "./editorial";
import {
  testedProducts,
  marketListings,
  commercializationOrders,
  commercializationOrderItems,
  commercializationMetrics,
  vendorStores,
  marketplaceCategories,
  catalogProducts,
  productVariants,
  shoppingCarts,
  cartItems,
  shippingAddresses,
  coupons,
  orders,
  orderItems,
  orderShipments,
  productReviews,
  auctions,
  auctionBids,
  digitalEntitlements,
} from "./market";
import {
  subscriptionPlans,
  organizationSubscriptions,
  paymentTransactions,
  escrowAccounts,
  invoices,
} from "./billing";
import {
  consultationInquiries,
  jobPostings,
  jobApplications,
  notifications,
  webhookEndpoints,
  webhookDeliveries,
} from "./operations";
import {
  departments,
  workforceProfiles,
  volunteerHoursLogs,
  announcements,
} from "./workforce";
import {
  researchPapers,
  researchPaperCollaborators,
  researchPaperVersions,
  researchPaperReviews,
  researchPaperCitations,
  researchPaperComments,
  workspaceTasks,
} from "./research-workspace";
import {
  conversations,
  conversationParticipants,
  messages,
  messageReactions,
  notificationPreferences,
} from "./messaging";
import { ethicsApprovals, consentForms, consentRecords } from "./ethics";

// ============================================================================
// GEO & TRADE CORRIDORS RELATIONS
// ============================================================================
export const currenciesRelations = relations(currencies, ({ many }) => ({
  countries: many(countries),
  marketListings: many(marketListings),
  productVariants: many(productVariants),
  orders: many(orders),
  subscriptionPlans: many(subscriptionPlans),
  paymentTransactions: many(paymentTransactions),
  invoices: many(invoices),
}));

export const countriesRelations = relations(countries, ({ one, many }) => ({
  defaultCurrency: one(currencies, {
    fields: [countries.defaultCurrencyCode],
    references: [currencies.code],
  }),
  regions: many(regions),
  corridorLinks: many(tradeCorridorCountries),
  regulations: many(regulatoryJurisdictions),
  panels: many(panels),
  respondents: many(respondents),
  fieldAgents: many(fieldAgents),
  fieldCampaigns: many(fieldCampaigns),
  dealOpportunities: many(dealOpportunities),
  distributorProfiles: many(distributorProfiles),
  marketSignals: many(marketSignals),
  marketInsights: many(marketInsights),
  polls: many(polls),
  blogPosts: many(blogPosts),
  researchReports: many(researchReports),
  vendorStores: many(vendorStores),
  jobPostings: many(jobPostings),
}));

export const regionsRelations = relations(regions, ({ one, many }) => ({
  country: one(countries, {
    fields: [regions.countryId],
    references: [countries.id],
  }),
  respondents: many(respondents),
  surveyQuotas: many(surveyQuotas),
  qualitativeSessions: many(qualitativeSessions),
  pollVotes: many(pollVotes),
  shippingAddresses: many(shippingAddresses),
}));

export const tradeCorridorsRelations = relations(tradeCorridors, ({ many }) => ({
  countries: many(tradeCorridorCountries),
  pollSeries: many(pollSeries),
  polls: many(polls),
  marketSignals: many(marketSignals),
  marketInsights: many(marketInsights),
  dealOpportunities: many(dealOpportunities),
  blogPosts: many(blogPosts),
  researchReports: many(researchReports),
  researchBriefs: many(researchBriefs),
  vendorStores: many(vendorStores),
  jobPostings: many(jobPostings),
}));

export const tradeCorridorCountriesRelations = relations(
  tradeCorridorCountries,
  ({ one }) => ({
    corridor: one(tradeCorridors, {
      fields: [tradeCorridorCountries.corridorId],
      references: [tradeCorridors.id],
    }),
    country: one(countries, {
      fields: [tradeCorridorCountries.countryId],
      references: [countries.id],
    }),
  })
);

export const regulatoryJurisdictionsRelations = relations(
  regulatoryJurisdictions,
  ({ one }) => ({
    country: one(countries, {
      fields: [regulatoryJurisdictions.countryId],
      references: [countries.id],
    }),
  })
);

// ============================================================================
// CORE / BETTER AUTH / TENANCY RELATIONS
// ============================================================================
export const usersRelations = relations(users, ({ one, many }) => ({
  country: one(countries, {
    fields: [users.countryId],
    references: [countries.id],
  }),
  sessions: many(sessions),
  accounts: many(accounts),
  memberships: many(members),
  sentInvitations: many(invitations),
  apiKeys: many(apiKeys),
  auditLogs: many(auditLogs),
  roleAssignments: many(userRoleAssignments, {
    relationName: "roleAssignmentUser",
  }),
  assignedRoles: many(userRoleAssignments, {
    relationName: "roleAssignmentAssigner",
  }),
  permissionOverrides: many(permissionOverrides, {
    relationName: "overrideUser",
  }),
  grantedOverrides: many(permissionOverrides, {
    relationName: "overrideGrantor",
  }),
  fieldAgentProfile: one(fieldAgents, {
    fields: [users.id],
    references: [fieldAgents.userId],
  }),
  editorialProfile: many(editorialAuthors),
  blogComments: many(blogComments, { relationName: "commentAuthor" }),
  moderatedComments: many(blogComments, { relationName: "commentModerator" }),
  blogReactions: many(blogReactions),
  pollVotes: many(pollVotes),
  vendorStores: many(vendorStores),
  shoppingCarts: many(shoppingCarts),
  shippingAddresses: many(shippingAddresses),
  orders: many(orders),
  productReviews: many(productReviews),
  auctionBids: many(auctionBids),
  digitalEntitlements: many(digitalEntitlements),
  notifications: many(notifications),
  jobApplications: many(jobApplications, { relationName: "jobApplicant" }),
  reviewedApplications: many(jobApplications, { relationName: "jobReviewer" }),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, {
    fields: [sessions.userId],
    references: [users.id],
  }),
}));

export const accountsRelations = relations(accounts, ({ one }) => ({
  user: one(users, {
    fields: [accounts.userId],
    references: [users.id],
  }),
}));

export const organizationsRelations = relations(organizations, ({ one, many }) => ({
  headquartersCountry: one(countries, {
    fields: [organizations.headquartersCountryId],
    references: [countries.id],
  }),
  members: many(members),
  invitations: many(invitations),
  apiKeys: many(apiKeys),
  auditLogs: many(auditLogs),
  roleAssignments: many(userRoleAssignments),
  permissionOverrides: many(permissionOverrides),
  panels: many(panels),
  researchProjects: many(researchProjects),
  pollSeries: many(pollSeries),
  polls: many(polls),
  marketInsights: many(marketInsights),
  dealOpportunities: many(dealOpportunities),
  distributorProfiles: many(distributorProfiles),
  hostedDealRooms: many(dealRooms, { relationName: "dealRoomHost" }),
  partnerDealRooms: many(dealRooms, { relationName: "dealRoomPartner" }),
  testedProducts: many(testedProducts),
  vendorStores: many(vendorStores),
  orders: many(orders),
  digitalEntitlements: many(digitalEntitlements),
  subscriptions: many(organizationSubscriptions),
  buyerEscrows: many(escrowAccounts, { relationName: "escrowBuyer" }),
  sellerEscrows: many(escrowAccounts, { relationName: "escrowSeller" }),
  invoices: many(invoices),
  webhookEndpoints: many(webhookEndpoints),
}));

export const membersRelations = relations(members, ({ one }) => ({
  organization: one(organizations, {
    fields: [members.organizationId],
    references: [organizations.id],
  }),
  user: one(users, {
    fields: [members.userId],
    references: [users.id],
  }),
}));

export const invitationsRelations = relations(invitations, ({ one }) => ({
  organization: one(organizations, {
    fields: [invitations.organizationId],
    references: [organizations.id],
  }),
  inviter: one(users, {
    fields: [invitations.inviterId],
    references: [users.id],
  }),
}));

export const apiKeysRelations = relations(apiKeys, ({ one }) => ({
  organization: one(organizations, {
    fields: [apiKeys.organizationId],
    references: [organizations.id],
  }),
  user: one(users, {
    fields: [apiKeys.userId],
    references: [users.id],
  }),
}));

export const auditLogsRelations = relations(auditLogs, ({ one }) => ({
  organization: one(organizations, {
    fields: [auditLogs.organizationId],
    references: [organizations.id],
  }),
  actor: one(users, {
    fields: [auditLogs.actorId],
    references: [users.id],
  }),
}));

// ============================================================================
// RBAC RELATIONS
// ============================================================================
export const rolesRelations = relations(roles, ({ many }) => ({
  rolePermissions: many(rolePermissions),
  userAssignments: many(userRoleAssignments),
}));

export const permissionsRelations = relations(permissions, ({ many }) => ({
  rolePermissions: many(rolePermissions),
  overrides: many(permissionOverrides),
}));

export const rolePermissionsRelations = relations(rolePermissions, ({ one }) => ({
  role: one(roles, {
    fields: [rolePermissions.roleId],
    references: [roles.id],
  }),
  permission: one(permissions, {
    fields: [rolePermissions.permissionId],
    references: [permissions.id],
  }),
}));

export const userRoleAssignmentsRelations = relations(
  userRoleAssignments,
  ({ one }) => ({
    user: one(users, {
      fields: [userRoleAssignments.userId],
      references: [users.id],
      relationName: "roleAssignmentUser",
    }),
    role: one(roles, {
      fields: [userRoleAssignments.roleId],
      references: [roles.id],
    }),
    organization: one(organizations, {
      fields: [userRoleAssignments.organizationId],
      references: [organizations.id],
    }),
    assignedBy: one(users, {
      fields: [userRoleAssignments.assignedById],
      references: [users.id],
      relationName: "roleAssignmentAssigner",
    }),
  })
);

export const permissionOverridesRelations = relations(
  permissionOverrides,
  ({ one }) => ({
    user: one(users, {
      fields: [permissionOverrides.userId],
      references: [users.id],
      relationName: "overrideUser",
    }),
    permission: one(permissions, {
      fields: [permissionOverrides.permissionId],
      references: [permissions.id],
    }),
    organization: one(organizations, {
      fields: [permissionOverrides.organizationId],
      references: [organizations.id],
    }),
    grantedBy: one(users, {
      fields: [permissionOverrides.grantedById],
      references: [users.id],
      relationName: "overrideGrantor",
    }),
  })
);

// ============================================================================
// RESEARCH & SURVEY RELATIONS
// ============================================================================
export const panelsRelations = relations(panels, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [panels.organizationId],
    references: [organizations.id],
  }),
  country: one(countries, {
    fields: [panels.countryId],
    references: [countries.id],
  }),
  respondents: many(respondents),
}));

export const respondentsRelations = relations(respondents, ({ one, many }) => ({
  panel: one(panels, {
    fields: [respondents.panelId],
    references: [panels.id],
  }),
  country: one(countries, {
    fields: [respondents.countryId],
    references: [countries.id],
  }),
  region: one(regions, {
    fields: [respondents.regionId],
    references: [regions.id],
  }),
  user: one(users, {
    fields: [respondents.userId],
    references: [users.id],
  }),
  surveyInvitations: many(surveyInvitations),
  surveyResponses: many(surveyResponses),
  pollVotes: many(pollVotes),
  rewardTransactions: many(respondentRewardTransactions),
}));

export const respondentRewardTransactionsRelations = relations(
  respondentRewardTransactions,
  ({ one }) => ({
    respondent: one(respondents, {
      fields: [respondentRewardTransactions.respondentId],
      references: [respondents.id],
    }),
    currency: one(currencies, {
      fields: [respondentRewardTransactions.currencyCode],
      references: [currencies.code],
    }),
  })
);

export const researchProjectsRelations = relations(
  researchProjects,
  ({ one, many }) => ({
    organization: one(organizations, {
      fields: [researchProjects.organizationId],
      references: [organizations.id],
    }),
    createdBy: one(users, {
      fields: [researchProjects.createdById],
      references: [users.id],
    }),
    surveys: many(surveys),
    mediaAttachments: many(mediaAttachments),
    qualitativeSessions: many(qualitativeSessions),
    syntheticRuns: many(syntheticRuns),
    fieldCampaigns: many(fieldCampaigns),
    researchReports: many(researchReports),
  })
);

export const surveysRelations = relations(surveys, ({ one, many }) => ({
  project: one(researchProjects, {
    fields: [surveys.projectId],
    references: [researchProjects.id],
  }),
  quotas: many(surveyQuotas),
  invitations: many(surveyInvitations),
  questions: many(questions),
  responses: many(surveyResponses),
}));

export const surveyQuotasRelations = relations(surveyQuotas, ({ one, many }) => ({
  survey: one(surveys, {
    fields: [surveyQuotas.surveyId],
    references: [surveys.id],
  }),
  country: one(countries, {
    fields: [surveyQuotas.countryId],
    references: [countries.id],
  }),
  region: one(regions, {
    fields: [surveyQuotas.regionId],
    references: [regions.id],
  }),
  responses: many(surveyResponses),
}));

export const surveyInvitationsRelations = relations(
  surveyInvitations,
  ({ one }) => ({
    survey: one(surveys, {
      fields: [surveyInvitations.surveyId],
      references: [surveys.id],
    }),
    respondent: one(respondents, {
      fields: [surveyInvitations.respondentId],
      references: [respondents.id],
    }),
  })
);

export const questionsRelations = relations(questions, ({ one, many }) => ({
  survey: one(surveys, {
    fields: [questions.surveyId],
    references: [surveys.id],
  }),
  answers: many(surveyAnswers),
}));

export const surveyResponsesRelations = relations(
  surveyResponses,
  ({ one, many }) => ({
    survey: one(surveys, {
      fields: [surveyResponses.surveyId],
      references: [surveys.id],
    }),
    respondent: one(respondents, {
      fields: [surveyResponses.respondentId],
      references: [respondents.id],
    }),
    quota: one(surveyQuotas, {
      fields: [surveyResponses.quotaId],
      references: [surveyQuotas.id],
    }),
    answers: many(surveyAnswers),
    mediaAttachments: many(mediaAttachments),
    fieldSubmission: one(fieldSubmissions, {
      fields: [surveyResponses.id],
      references: [fieldSubmissions.surveyResponseId],
    }),
  })
);

export const surveyAnswersRelations = relations(surveyAnswers, ({ one }) => ({
  response: one(surveyResponses, {
    fields: [surveyAnswers.responseId],
    references: [surveyResponses.id],
  }),
  question: one(questions, {
    fields: [surveyAnswers.questionId],
    references: [questions.id],
  }),
}));

export const mediaAttachmentsRelations = relations(
  mediaAttachments,
  ({ one }) => ({
    project: one(researchProjects, {
      fields: [mediaAttachments.projectId],
      references: [researchProjects.id],
    }),
    response: one(surveyResponses, {
      fields: [mediaAttachments.responseId],
      references: [surveyResponses.id],
    }),
  })
);

export const qualitativeSessionsRelations = relations(
  qualitativeSessions,
  ({ one }) => ({
    project: one(researchProjects, {
      fields: [qualitativeSessions.projectId],
      references: [researchProjects.id],
    }),
    country: one(countries, {
      fields: [qualitativeSessions.countryId],
      references: [countries.id],
    }),
    region: one(regions, {
      fields: [qualitativeSessions.regionId],
      references: [regions.id],
    }),
    moderator: one(users, {
      fields: [qualitativeSessions.moderatorUserId],
      references: [users.id],
    }),
    transcriptAttachment: one(mediaAttachments, {
      fields: [qualitativeSessions.transcriptAttachmentId],
      references: [mediaAttachments.id],
    }),
  })
);

export const syntheticRunsRelations = relations(syntheticRuns, ({ one }) => ({
  project: one(researchProjects, {
    fields: [syntheticRuns.projectId],
    references: [researchProjects.id],
  }),
  targetCountry: one(countries, {
    fields: [syntheticRuns.targetCountryId],
    references: [countries.id],
  }),
}));

// ============================================================================
// STRATUM POLLS RELATIONS
// ============================================================================
export const pollSeriesRelations = relations(pollSeries, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [pollSeries.organizationId],
    references: [organizations.id],
  }),
  corridor: one(tradeCorridors, {
    fields: [pollSeries.corridorId],
    references: [tradeCorridors.id],
  }),
  createdBy: one(users, {
    fields: [pollSeries.createdById],
    references: [users.id],
  }),
  polls: many(polls),
}));

export const pollsRelations = relations(polls, ({ one, many }) => ({
  series: one(pollSeries, {
    fields: [polls.seriesId],
    references: [pollSeries.id],
  }),
  organization: one(organizations, {
    fields: [polls.organizationId],
    references: [organizations.id],
  }),
  author: one(users, {
    fields: [polls.authorId],
    references: [users.id],
  }),
  country: one(countries, {
    fields: [polls.countryId],
    references: [countries.id],
  }),
  corridor: one(tradeCorridors, {
    fields: [polls.corridorId],
    references: [tradeCorridors.id],
  }),
  options: many(pollOptions),
  votes: many(pollVotes),
}));

export const pollOptionsRelations = relations(pollOptions, ({ one, many }) => ({
  poll: one(polls, {
    fields: [pollOptions.pollId],
    references: [polls.id],
  }),
  votes: many(pollVotes),
}));

export const pollVotesRelations = relations(pollVotes, ({ one }) => ({
  poll: one(polls, {
    fields: [pollVotes.pollId],
    references: [polls.id],
  }),
  option: one(pollOptions, {
    fields: [pollVotes.optionId],
    references: [pollOptions.id],
  }),
  user: one(users, {
    fields: [pollVotes.userId],
    references: [users.id],
  }),
  respondent: one(respondents, {
    fields: [pollVotes.respondentId],
    references: [respondents.id],
  }),
  country: one(countries, {
    fields: [pollVotes.countryId],
    references: [countries.id],
  }),
  region: one(regions, {
    fields: [pollVotes.regionId],
    references: [regions.id],
  }),
}));

// ============================================================================
// INTELLIGENCE GRAPH RELATIONS
// ============================================================================
export const graphNodesRelations = relations(graphNodes, ({ one, many }) => ({
  country: one(countries, {
    fields: [graphNodes.countryId],
    references: [countries.id],
  }),
  outgoingEdges: many(graphEdges, { relationName: "sourceNode" }),
  incomingEdges: many(graphEdges, { relationName: "targetNode" }),
}));

export const graphEdgesRelations = relations(graphEdges, ({ one }) => ({
  sourceNode: one(graphNodes, {
    fields: [graphEdges.sourceNodeId],
    references: [graphNodes.id],
    relationName: "sourceNode",
  }),
  targetNode: one(graphNodes, {
    fields: [graphEdges.targetNodeId],
    references: [graphNodes.id],
    relationName: "targetNode",
  }),
}));

export const marketSignalsRelations = relations(marketSignals, ({ one }) => ({
  country: one(countries, {
    fields: [marketSignals.countryId],
    references: [countries.id],
  }),
  corridor: one(tradeCorridors, {
    fields: [marketSignals.corridorId],
    references: [tradeCorridors.id],
  }),
}));

export const marketInsightsRelations = relations(
  marketInsights,
  ({ one, many }) => ({
    organization: one(organizations, {
      fields: [marketInsights.organizationId],
      references: [organizations.id],
    }),
    country: one(countries, {
      fields: [marketInsights.countryId],
      references: [countries.id],
    }),
    corridor: one(tradeCorridors, {
      fields: [marketInsights.corridorId],
      references: [tradeCorridors.id],
    }),
    dealOpportunities: many(dealOpportunities),
  })
);

// ============================================================================
// INTERMEDIATION & DEAL ROOM RELATIONS
// ============================================================================
export const dealOpportunitiesRelations = relations(
  dealOpportunities,
  ({ one, many }) => ({
    ownerOrganization: one(organizations, {
      fields: [dealOpportunities.ownerOrganizationId],
      references: [organizations.id],
    }),
    targetCountry: one(countries, {
      fields: [dealOpportunities.targetCountryId],
      references: [countries.id],
    }),
    corridor: one(tradeCorridors, {
      fields: [dealOpportunities.corridorId],
      references: [tradeCorridors.id],
    }),
    sourceInsight: one(marketInsights, {
      fields: [dealOpportunities.sourceInsightId],
      references: [marketInsights.id],
    }),
    matches: many(matches),
    dealRooms: many(dealRooms),
  })
);

export const distributorProfilesRelations = relations(
  distributorProfiles,
  ({ one, many }) => ({
    organization: one(organizations, {
      fields: [distributorProfiles.organizationId],
      references: [organizations.id],
    }),
    country: one(countries, {
      fields: [distributorProfiles.countryId],
      references: [countries.id],
    }),
    matches: many(matches),
  })
);

export const matchesRelations = relations(matches, ({ one }) => ({
  opportunity: one(dealOpportunities, {
    fields: [matches.dealOpportunityId],
    references: [dealOpportunities.id],
  }),
  distributor: one(distributorProfiles, {
    fields: [matches.distributorProfileId],
    references: [distributorProfiles.id],
  }),
}));

export const dealRoomsRelations = relations(dealRooms, ({ one, many }) => ({
  opportunity: one(dealOpportunities, {
    fields: [dealRooms.dealOpportunityId],
    references: [dealOpportunities.id],
  }),
  hostOrganization: one(organizations, {
    fields: [dealRooms.hostOrganizationId],
    references: [organizations.id],
    relationName: "dealRoomHost",
  }),
  partnerOrganization: one(organizations, {
    fields: [dealRooms.partnerOrganizationId],
    references: [organizations.id],
    relationName: "dealRoomPartner",
  }),
  participants: many(dealRoomParticipants),
  documents: many(dealDocuments),
  messages: many(dealRoomMessages),
  escrowAccounts: many(escrowAccounts),
  paymentTransactions: many(paymentTransactions),
}));

export const dealRoomParticipantsRelations = relations(
  dealRoomParticipants,
  ({ one }) => ({
    dealRoom: one(dealRooms, {
      fields: [dealRoomParticipants.dealRoomId],
      references: [dealRooms.id],
    }),
    user: one(users, {
      fields: [dealRoomParticipants.userId],
      references: [users.id],
    }),
    organization: one(organizations, {
      fields: [dealRoomParticipants.organizationId],
      references: [organizations.id],
    }),
  })
);

export const dealDocumentsRelations = relations(dealDocuments, ({ one }) => ({
  dealRoom: one(dealRooms, {
    fields: [dealDocuments.dealRoomId],
    references: [dealRooms.id],
  }),
  uploader: one(users, {
    fields: [dealDocuments.uploaderId],
    references: [users.id],
  }),
}));

export const dealRoomMessagesRelations = relations(
  dealRoomMessages,
  ({ one }) => ({
    dealRoom: one(dealRooms, {
      fields: [dealRoomMessages.dealRoomId],
      references: [dealRooms.id],
    }),
    sender: one(users, {
      fields: [dealRoomMessages.senderUserId],
      references: [users.id],
    }),
    attachment: one(dealDocuments, {
      fields: [dealRoomMessages.attachmentDocId],
      references: [dealDocuments.id],
    }),
  })
);

// ============================================================================
// FIELD FORCE RELATIONS
// ============================================================================
export const fieldAgentsRelations = relations(fieldAgents, ({ one, many }) => ({
  user: one(users, {
    fields: [fieldAgents.userId],
    references: [users.id],
  }),
  country: one(countries, {
    fields: [fieldAgents.countryId],
    references: [countries.id],
  }),
  assignments: many(fieldCampaignAssignments),
  submissions: many(fieldSubmissions),
}));

export const fieldCampaignsRelations = relations(
  fieldCampaigns,
  ({ one, many }) => ({
    project: one(researchProjects, {
      fields: [fieldCampaigns.projectId],
      references: [researchProjects.id],
    }),
    country: one(countries, {
      fields: [fieldCampaigns.countryId],
      references: [countries.id],
    }),
    assignments: many(fieldCampaignAssignments),
    submissions: many(fieldSubmissions),
  })
);

export const fieldCampaignAssignmentsRelations = relations(
  fieldCampaignAssignments,
  ({ one }) => ({
    campaign: one(fieldCampaigns, {
      fields: [fieldCampaignAssignments.fieldCampaignId],
      references: [fieldCampaigns.id],
    }),
    agent: one(fieldAgents, {
      fields: [fieldCampaignAssignments.fieldAgentId],
      references: [fieldAgents.id],
    }),
    supervisor: one(users, {
      fields: [fieldCampaignAssignments.supervisorUserId],
      references: [users.id],
    }),
    currency: one(currencies, {
      fields: [fieldCampaignAssignments.currencyCode],
      references: [currencies.code],
    }),
  })
);

export const fieldSubmissionsRelations = relations(
  fieldSubmissions,
  ({ one, many }) => ({
    campaign: one(fieldCampaigns, {
      fields: [fieldSubmissions.fieldCampaignId],
      references: [fieldCampaigns.id],
    }),
    agent: one(fieldAgents, {
      fields: [fieldSubmissions.fieldAgentId],
      references: [fieldAgents.id],
    }),
    surveyResponse: one(surveyResponses, {
      fields: [fieldSubmissions.surveyResponseId],
      references: [surveyResponses.id],
    }),
    qualityAudits: many(fieldQualityAudits),
  })
);

export const fieldQualityAuditsRelations = relations(
  fieldQualityAudits,
  ({ one }) => ({
    submission: one(fieldSubmissions, {
      fields: [fieldQualityAudits.fieldSubmissionId],
      references: [fieldSubmissions.id],
    }),
    auditor: one(users, {
      fields: [fieldQualityAudits.auditorId],
      references: [users.id],
    }),
  })
);

// ============================================================================
// EDITORIAL, BLOGS, REPORTS & BRIEFS RELATIONS
// ============================================================================
export const editorialAuthorsRelations = relations(
  editorialAuthors,
  ({ one, many }) => ({
    user: one(users, {
      fields: [editorialAuthors.userId],
      references: [users.id],
    }),
    blogPosts: many(blogPosts),
    researchReports: many(researchReports),
  })
);

export const contentCategoriesRelations = relations(
  contentCategories,
  ({ one, many }) => ({
    parent: one(contentCategories, {
      fields: [contentCategories.parentId],
      references: [contentCategories.id],
      relationName: "contentCategoryHierarchy",
    }),
    children: many(contentCategories, {
      relationName: "contentCategoryHierarchy",
    }),
    blogPosts: many(blogPosts),
    researchReports: many(researchReports),
  })
);

export const tagsRelations = relations(tags, ({ many }) => ({
  blogPosts: many(blogPostTags),
}));

export const blogPostsRelations = relations(blogPosts, ({ one, many }) => ({
  author: one(editorialAuthors, {
    fields: [blogPosts.authorId],
    references: [editorialAuthors.id],
  }),
  category: one(contentCategories, {
    fields: [blogPosts.categoryId],
    references: [contentCategories.id],
  }),
  corridor: one(tradeCorridors, {
    fields: [blogPosts.corridorId],
    references: [tradeCorridors.id],
  }),
  country: one(countries, {
    fields: [blogPosts.countryId],
    references: [countries.id],
  }),
  postTags: many(blogPostTags),
  comments: many(blogComments),
  reactions: many(blogReactions),
}));

export const blogPostTagsRelations = relations(blogPostTags, ({ one }) => ({
  post: one(blogPosts, {
    fields: [blogPostTags.postId],
    references: [blogPosts.id],
  }),
  tag: one(tags, {
    fields: [blogPostTags.tagId],
    references: [tags.id],
  }),
}));

export const blogCommentsRelations = relations(
  blogComments,
  ({ one, many }) => ({
    post: one(blogPosts, {
      fields: [blogComments.postId],
      references: [blogPosts.id],
    }),
    parent: one(blogComments, {
      fields: [blogComments.parentId],
      references: [blogComments.id],
      relationName: "commentThread",
    }),
    replies: many(blogComments, { relationName: "commentThread" }),
    author: one(users, {
      fields: [blogComments.userId],
      references: [users.id],
      relationName: "commentAuthor",
    }),
    moderator: one(users, {
      fields: [blogComments.moderatedById],
      references: [users.id],
      relationName: "commentModerator",
    }),
  })
);

export const blogReactionsRelations = relations(blogReactions, ({ one }) => ({
  post: one(blogPosts, {
    fields: [blogReactions.postId],
    references: [blogPosts.id],
  }),
  user: one(users, {
    fields: [blogReactions.userId],
    references: [users.id],
  }),
}));

export const researchReportsRelations = relations(
  researchReports,
  ({ one, many }) => ({
    category: one(contentCategories, {
      fields: [researchReports.categoryId],
      references: [contentCategories.id],
    }),
    corridor: one(tradeCorridors, {
      fields: [researchReports.corridorId],
      references: [tradeCorridors.id],
    }),
    country: one(countries, {
      fields: [researchReports.countryId],
      references: [countries.id],
    }),
    currency: one(currencies, {
      fields: [researchReports.currencyCode],
      references: [currencies.code],
    }),
    sourceProject: one(researchProjects, {
      fields: [researchReports.sourceProjectId],
      references: [researchProjects.id],
    }),
    author: one(editorialAuthors, {
      fields: [researchReports.authorId],
      references: [editorialAuthors.id],
    }),
    catalogProducts: many(catalogProducts),
    entitlements: many(digitalEntitlements),
  })
);

export const researchBriefsRelations = relations(researchBriefs, ({ one }) => ({
  corridor: one(tradeCorridors, {
    fields: [researchBriefs.corridorId],
    references: [tradeCorridors.id],
  }),
}));

export const newsletterSubscribersRelations = relations(
  newsletterSubscribers,
  ({ one }) => ({
    user: one(users, {
      fields: [newsletterSubscribers.userId],
      references: [users.id],
    }),
  })
);

// ============================================================================
// MARKETPLACE, SHOP, AUCTIONS & ENTITLEMENTS RELATIONS
// ============================================================================
export const testedProductsRelations = relations(
  testedProducts,
  ({ one, many }) => ({
    organization: one(organizations, {
      fields: [testedProducts.organizationId],
      references: [organizations.id],
    }),
    originCountry: one(countries, {
      fields: [testedProducts.originCountryId],
      references: [countries.id],
    }),
    listings: many(marketListings),
    metrics: many(commercializationMetrics),
    catalogProducts: many(catalogProducts),
  })
);

export const marketListingsRelations = relations(
  marketListings,
  ({ one, many }) => ({
    product: one(testedProducts, {
      fields: [marketListings.testedProductId],
      references: [testedProducts.id],
    }),
    country: one(countries, {
      fields: [marketListings.targetCountryId],
      references: [countries.id],
    }),
    currency: one(currencies, {
      fields: [marketListings.currencyCode],
      references: [currencies.code],
    }),
    orderItems: many(commercializationOrderItems),
  })
);

export const commercializationOrdersRelations = relations(
  commercializationOrders,
  ({ one, many }) => ({
    buyer: one(users, {
      fields: [commercializationOrders.buyerUserId],
      references: [users.id],
    }),
    destinationCountry: one(countries, {
      fields: [commercializationOrders.destinationCountryId],
      references: [countries.id],
    }),
    currency: one(currencies, {
      fields: [commercializationOrders.currencyCode],
      references: [currencies.code],
    }),
    items: many(commercializationOrderItems),
  })
);

export const commercializationOrderItemsRelations = relations(
  commercializationOrderItems,
  ({ one }) => ({
    order: one(commercializationOrders, {
      fields: [commercializationOrderItems.orderId],
      references: [commercializationOrders.id],
    }),
    listing: one(marketListings, {
      fields: [commercializationOrderItems.listingId],
      references: [marketListings.id],
    }),
  })
);

export const commercializationMetricsRelations = relations(
  commercializationMetrics,
  ({ one }) => ({
    product: one(testedProducts, {
      fields: [commercializationMetrics.testedProductId],
      references: [testedProducts.id],
    }),
    country: one(countries, {
      fields: [commercializationMetrics.countryId],
      references: [countries.id],
    }),
  })
);

export const vendorStoresRelations = relations(
  vendorStores,
  ({ one, many }) => ({
    organization: one(organizations, {
      fields: [vendorStores.organizationId],
      references: [organizations.id],
    }),
    owner: one(users, {
      fields: [vendorStores.ownerUserId],
      references: [users.id],
    }),
    country: one(countries, {
      fields: [vendorStores.countryId],
      references: [countries.id],
    }),
    corridor: one(tradeCorridors, {
      fields: [vendorStores.corridorId],
      references: [tradeCorridors.id],
    }),
    products: many(catalogProducts),
    coupons: many(coupons),
    orderItems: many(orderItems),
    shipments: many(orderShipments),
    auctions: many(auctions),
  })
);

export const marketplaceCategoriesRelations = relations(
  marketplaceCategories,
  ({ one, many }) => ({
    parent: one(marketplaceCategories, {
      fields: [marketplaceCategories.parentId],
      references: [marketplaceCategories.id],
      relationName: "marketplaceCategoryHierarchy",
    }),
    children: many(marketplaceCategories, {
      relationName: "marketplaceCategoryHierarchy",
    }),
    products: many(catalogProducts),
  })
);

export const catalogProductsRelations = relations(
  catalogProducts,
  ({ one, many }) => ({
    vendorStore: one(vendorStores, {
      fields: [catalogProducts.vendorStoreId],
      references: [vendorStores.id],
    }),
    category: one(marketplaceCategories, {
      fields: [catalogProducts.categoryId],
      references: [marketplaceCategories.id],
    }),
    testedProduct: one(testedProducts, {
      fields: [catalogProducts.testedProductId],
      references: [testedProducts.id],
    }),
    researchReport: one(researchReports, {
      fields: [catalogProducts.researchReportId],
      references: [researchReports.id],
    }),
    originCountry: one(countries, {
      fields: [catalogProducts.originCountryId],
      references: [countries.id],
    }),
    variants: many(productVariants),
    reviews: many(productReviews),
    auctions: many(auctions),
    orderItems: many(orderItems),
    entitlements: many(digitalEntitlements),
  })
);

export const productVariantsRelations = relations(
  productVariants,
  ({ one, many }) => ({
    product: one(catalogProducts, {
      fields: [productVariants.productId],
      references: [catalogProducts.id],
    }),
    currency: one(currencies, {
      fields: [productVariants.currencyCode],
      references: [currencies.code],
    }),
    cartItems: many(cartItems),
    orderItems: many(orderItems),
    auctions: many(auctions),
  })
);

export const shoppingCartsRelations = relations(
  shoppingCarts,
  ({ one, many }) => ({
    user: one(users, {
      fields: [shoppingCarts.userId],
      references: [users.id],
    }),
    organization: one(organizations, {
      fields: [shoppingCarts.organizationId],
      references: [organizations.id],
    }),
    currency: one(currencies, {
      fields: [shoppingCarts.currencyCode],
      references: [currencies.code],
    }),
    items: many(cartItems),
  })
);

export const cartItemsRelations = relations(cartItems, ({ one }) => ({
  cart: one(shoppingCarts, {
    fields: [cartItems.cartId],
    references: [shoppingCarts.id],
  }),
  variant: one(productVariants, {
    fields: [cartItems.variantId],
    references: [productVariants.id],
  }),
}));

export const shippingAddressesRelations = relations(
  shippingAddresses,
  ({ one }) => ({
    user: one(users, {
      fields: [shippingAddresses.userId],
      references: [users.id],
    }),
    organization: one(organizations, {
      fields: [shippingAddresses.organizationId],
      references: [organizations.id],
    }),
    country: one(countries, {
      fields: [shippingAddresses.countryId],
      references: [countries.id],
    }),
    region: one(regions, {
      fields: [shippingAddresses.regionId],
      references: [regions.id],
    }),
  })
);

export const couponsRelations = relations(coupons, ({ one, many }) => ({
  vendorStore: one(vendorStores, {
    fields: [coupons.vendorStoreId],
    references: [vendorStores.id],
  }),
  currency: one(currencies, {
    fields: [coupons.currencyCode],
    references: [currencies.code],
  }),
  orders: many(orders),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  buyerUser: one(users, {
    fields: [orders.buyerUserId],
    references: [users.id],
  }),
  buyerOrganization: one(organizations, {
    fields: [orders.buyerOrganizationId],
    references: [organizations.id],
  }),
  shippingAddress: one(shippingAddresses, {
    fields: [orders.shippingAddressId],
    references: [shippingAddresses.id],
  }),
  coupon: one(coupons, {
    fields: [orders.couponId],
    references: [coupons.id],
  }),
  currency: one(currencies, {
    fields: [orders.currencyCode],
    references: [currencies.code],
  }),
  items: many(orderItems),
  shipments: many(orderShipments),
  paymentTransactions: many(paymentTransactions),
  escrowAccounts: many(escrowAccounts),
  invoices: many(invoices),
}));

export const orderItemsRelations = relations(orderItems, ({ one, many }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
  vendorStore: one(vendorStores, {
    fields: [orderItems.vendorStoreId],
    references: [vendorStores.id],
  }),
  product: one(catalogProducts, {
    fields: [orderItems.productId],
    references: [catalogProducts.id],
  }),
  variant: one(productVariants, {
    fields: [orderItems.variantId],
    references: [productVariants.id],
  }),
  reviews: many(productReviews),
  digitalEntitlements: many(digitalEntitlements),
}));

export const orderShipmentsRelations = relations(orderShipments, ({ one }) => ({
  order: one(orders, {
    fields: [orderShipments.orderId],
    references: [orders.id],
  }),
  vendorStore: one(vendorStores, {
    fields: [orderShipments.vendorStoreId],
    references: [vendorStores.id],
  }),
}));

export const productReviewsRelations = relations(productReviews, ({ one }) => ({
  product: one(catalogProducts, {
    fields: [productReviews.productId],
    references: [catalogProducts.id],
  }),
  user: one(users, {
    fields: [productReviews.userId],
    references: [users.id],
  }),
  orderItem: one(orderItems, {
    fields: [productReviews.orderItemId],
    references: [orderItems.id],
  }),
}));

export const auctionsRelations = relations(auctions, ({ one, many }) => ({
  product: one(catalogProducts, {
    fields: [auctions.productId],
    references: [catalogProducts.id],
  }),
  variant: one(productVariants, {
    fields: [auctions.variantId],
    references: [productVariants.id],
  }),
  vendorStore: one(vendorStores, {
    fields: [auctions.vendorStoreId],
    references: [vendorStores.id],
  }),
  currency: one(currencies, {
    fields: [auctions.currencyCode],
    references: [currencies.code],
  }),
  bids: many(auctionBids),
  escrowAccounts: many(escrowAccounts),
}));

export const auctionBidsRelations = relations(auctionBids, ({ one }) => ({
  auction: one(auctions, {
    fields: [auctionBids.auctionId],
    references: [auctions.id],
  }),
  bidderUser: one(users, {
    fields: [auctionBids.bidderUserId],
    references: [users.id],
  }),
  bidderOrganization: one(organizations, {
    fields: [auctionBids.bidderOrganizationId],
    references: [organizations.id],
  }),
}));

export const digitalEntitlementsRelations = relations(
  digitalEntitlements,
  ({ one }) => ({
    user: one(users, {
      fields: [digitalEntitlements.userId],
      references: [users.id],
    }),
    organization: one(organizations, {
      fields: [digitalEntitlements.organizationId],
      references: [organizations.id],
    }),
    orderItem: one(orderItems, {
      fields: [digitalEntitlements.orderItemId],
      references: [orderItems.id],
    }),
    researchReport: one(researchReports, {
      fields: [digitalEntitlements.researchReportId],
      references: [researchReports.id],
    }),
    catalogProduct: one(catalogProducts, {
      fields: [digitalEntitlements.catalogProductId],
      references: [catalogProducts.id],
    }),
  })
);

// ============================================================================
// BILLING, PAYMENTS, ESCROW & INVOICES RELATIONS
// ============================================================================
export const subscriptionPlansRelations = relations(
  subscriptionPlans,
  ({ one, many }) => ({
    currency: one(currencies, {
      fields: [subscriptionPlans.currencyCode],
      references: [currencies.code],
    }),
    subscriptions: many(organizationSubscriptions),
  })
);

export const organizationSubscriptionsRelations = relations(
  organizationSubscriptions,
  ({ one, many }) => ({
    organization: one(organizations, {
      fields: [organizationSubscriptions.organizationId],
      references: [organizations.id],
    }),
    plan: one(subscriptionPlans, {
      fields: [organizationSubscriptions.planId],
      references: [subscriptionPlans.id],
    }),
    payments: many(paymentTransactions),
    invoices: many(invoices),
  })
);

export const paymentTransactionsRelations = relations(
  paymentTransactions,
  ({ one }) => ({
    order: one(orders, {
      fields: [paymentTransactions.orderId],
      references: [orders.id],
    }),
    subscription: one(organizationSubscriptions, {
      fields: [paymentTransactions.subscriptionId],
      references: [organizationSubscriptions.id],
    }),
    dealRoom: one(dealRooms, {
      fields: [paymentTransactions.dealRoomId],
      references: [dealRooms.id],
    }),
    payer: one(users, {
      fields: [paymentTransactions.payerUserId],
      references: [users.id],
    }),
    organization: one(organizations, {
      fields: [paymentTransactions.organizationId],
      references: [organizations.id],
    }),
    currency: one(currencies, {
      fields: [paymentTransactions.currencyCode],
      references: [currencies.code],
    }),
  })
);

export const escrowAccountsRelations = relations(escrowAccounts, ({ one }) => ({
  order: one(orders, {
    fields: [escrowAccounts.orderId],
    references: [orders.id],
  }),
  auction: one(auctions, {
    fields: [escrowAccounts.auctionId],
    references: [auctions.id],
  }),
  dealRoom: one(dealRooms, {
    fields: [escrowAccounts.dealRoomId],
    references: [dealRooms.id],
  }),
  buyerOrganization: one(organizations, {
    fields: [escrowAccounts.buyerOrganizationId],
    references: [organizations.id],
    relationName: "escrowBuyer",
  }),
  sellerOrganization: one(organizations, {
    fields: [escrowAccounts.sellerOrganizationId],
    references: [organizations.id],
    relationName: "escrowSeller",
  }),
  currency: one(currencies, {
    fields: [escrowAccounts.currencyCode],
    references: [currencies.code],
  }),
}));

export const invoicesRelations = relations(invoices, ({ one }) => ({
  organization: one(organizations, {
    fields: [invoices.organizationId],
    references: [organizations.id],
  }),
  user: one(users, {
    fields: [invoices.userId],
    references: [users.id],
  }),
  order: one(orders, {
    fields: [invoices.orderId],
    references: [orders.id],
  }),
  subscription: one(organizationSubscriptions, {
    fields: [invoices.subscriptionId],
    references: [organizationSubscriptions.id],
  }),
  currency: one(currencies, {
    fields: [invoices.currencyCode],
    references: [currencies.code],
  }),
}));

// ============================================================================
// OPERATIONS, CRM, CAREERS, NOTIFICATIONS & WEBHOOKS RELATIONS
// ============================================================================
export const consultationInquiriesRelations = relations(
  consultationInquiries,
  ({ one }) => ({
    country: one(countries, {
      fields: [consultationInquiries.countryId],
      references: [countries.id],
    }),
    assignedLead: one(users, {
      fields: [consultationInquiries.assignedLeadUserId],
      references: [users.id],
    }),
    convertedOrganization: one(organizations, {
      fields: [consultationInquiries.convertedOrganizationId],
      references: [organizations.id],
    }),
    convertedProject: one(researchProjects, {
      fields: [consultationInquiries.convertedProjectId],
      references: [researchProjects.id],
    }),
  })
);

export const jobPostingsRelations = relations(jobPostings, ({ one, many }) => ({
  country: one(countries, {
    fields: [jobPostings.countryId],
    references: [countries.id],
  }),
  corridor: one(tradeCorridors, {
    fields: [jobPostings.corridorId],
    references: [tradeCorridors.id],
  }),
  applications: many(jobApplications),
}));

export const jobApplicationsRelations = relations(
  jobApplications,
  ({ one }) => ({
    jobPosting: one(jobPostings, {
      fields: [jobApplications.jobPostingId],
      references: [jobPostings.id],
    }),
    applicant: one(users, {
      fields: [jobApplications.applicantUserId],
      references: [users.id],
      relationName: "jobApplicant",
    }),
    country: one(countries, {
      fields: [jobApplications.countryId],
      references: [countries.id],
    }),
    reviewer: one(users, {
      fields: [jobApplications.reviewerId],
      references: [users.id],
      relationName: "jobReviewer",
    }),
  })
);

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, {
    fields: [notifications.userId],
    references: [users.id],
  }),
  organization: one(organizations, {
    fields: [notifications.organizationId],
    references: [organizations.id],
  }),
}));

export const webhookEndpointsRelations = relations(
  webhookEndpoints,
  ({ one, many }) => ({
    organization: one(organizations, {
      fields: [webhookEndpoints.organizationId],
      references: [organizations.id],
    }),
    deliveries: many(webhookDeliveries),
  })
);

export const webhookDeliveriesRelations = relations(
  webhookDeliveries,
  ({ one }) => ({
    endpoint: one(webhookEndpoints, {
      fields: [webhookDeliveries.endpointId],
      references: [webhookEndpoints.id],
    }),
  })
);

// ============================================================================
// FRAPPE-STYLE NAMING SERIES & DOCUMENT LIFECYCLE RELATIONS
// ============================================================================
export const namingSeriesRelations = relations(namingSeries, ({ one }) => ({
  organization: one(organizations, {
    fields: [namingSeries.organizationId],
    references: [organizations.id],
  }),
}));

export const documentStatusLogsRelations = relations(
  documentStatusLogs,
  ({ one }) => ({
    organization: one(organizations, {
      fields: [documentStatusLogs.organizationId],
      references: [organizations.id],
    }),
    actor: one(users, {
      fields: [documentStatusLogs.actorId],
      references: [users.id],
    }),
  })
);

// ============================================================================
// WORKFORCE, VOLUNTEERS & PORTAL HR RELATIONS
// ============================================================================
export const departmentsRelations = relations(departments, ({ one, many }) => ({
  parent: one(departments, {
    fields: [departments.parentId],
    references: [departments.id],
    relationName: "departmentHierarchy",
  }),
  children: many(departments, { relationName: "departmentHierarchy" }),
  head: one(users, {
    fields: [departments.headUserId],
    references: [users.id],
  }),
  corridor: one(tradeCorridors, {
    fields: [departments.corridorId],
    references: [tradeCorridors.id],
  }),
  members: many(workforceProfiles),
  hoursLogs: many(volunteerHoursLogs),
  announcements: many(announcements),
  researchPapers: many(researchPapers),
  tasks: many(workspaceTasks),
  conversations: many(conversations),
}));

export const workforceProfilesRelations = relations(
  workforceProfiles,
  ({ one, many }) => ({
    user: one(users, {
      fields: [workforceProfiles.userId],
      references: [users.id],
      relationName: "workforceProfileUser",
    }),
    manager: one(users, {
      fields: [workforceProfiles.managerUserId],
      references: [users.id],
      relationName: "workforceProfileManager",
    }),
    department: one(departments, {
      fields: [workforceProfiles.departmentId],
      references: [departments.id],
    }),
    country: one(countries, {
      fields: [workforceProfiles.countryId],
      references: [countries.id],
    }),
    corridor: one(tradeCorridors, {
      fields: [workforceProfiles.corridorId],
      references: [tradeCorridors.id],
    }),
    currency: one(currencies, {
      fields: [workforceProfiles.currencyCode],
      references: [currencies.code],
    }),
    sourceApplication: one(jobApplications, {
      fields: [workforceProfiles.sourceApplicationId],
      references: [jobApplications.id],
    }),
    hoursLogs: many(volunteerHoursLogs),
  })
);

export const volunteerHoursLogsRelations = relations(
  volunteerHoursLogs,
  ({ one }) => ({
    workforceProfile: one(workforceProfiles, {
      fields: [volunteerHoursLogs.workforceProfileId],
      references: [workforceProfiles.id],
    }),
    department: one(departments, {
      fields: [volunteerHoursLogs.departmentId],
      references: [departments.id],
    }),
    approver: one(users, {
      fields: [volunteerHoursLogs.approverUserId],
      references: [users.id],
    }),
    currency: one(currencies, {
      fields: [volunteerHoursLogs.currencyCode],
      references: [currencies.code],
    }),
  })
);

export const announcementsRelations = relations(announcements, ({ one }) => ({
  department: one(departments, {
    fields: [announcements.departmentId],
    references: [departments.id],
  }),
  author: one(users, {
    fields: [announcements.authorUserId],
    references: [users.id],
  }),
}));

// ============================================================================
// RESEARCH PAPER STUDIO & PORTAL TASKS RELATIONS
// ============================================================================
export const researchPapersRelations = relations(
  researchPapers,
  ({ one, many }) => ({
    project: one(researchProjects, {
      fields: [researchPapers.projectId],
      references: [researchProjects.id],
    }),
    department: one(departments, {
      fields: [researchPapers.departmentId],
      references: [departments.id],
    }),
    corridor: one(tradeCorridors, {
      fields: [researchPapers.corridorId],
      references: [tradeCorridors.id],
    }),
    country: one(countries, {
      fields: [researchPapers.countryId],
      references: [countries.id],
    }),
    leadAuthor: one(users, {
      fields: [researchPapers.leadAuthorUserId],
      references: [users.id],
    }),
    linkedReport: one(researchReports, {
      fields: [researchPapers.linkedReportId],
      references: [researchReports.id],
    }),
    collaborators: many(researchPaperCollaborators),
    versions: many(researchPaperVersions),
    reviews: many(researchPaperReviews),
    citations: many(researchPaperCitations),
    comments: many(researchPaperComments),
    tasks: many(workspaceTasks),
    conversations: many(conversations),
  })
);

export const researchPaperCollaboratorsRelations = relations(
  researchPaperCollaborators,
  ({ one }) => ({
    paper: one(researchPapers, {
      fields: [researchPaperCollaborators.paperId],
      references: [researchPapers.id],
    }),
    user: one(users, {
      fields: [researchPaperCollaborators.userId],
      references: [users.id],
      relationName: "paperCollaboratorUser",
    }),
    invitedBy: one(users, {
      fields: [researchPaperCollaborators.invitedById],
      references: [users.id],
      relationName: "paperCollaboratorInviter",
    }),
  })
);

export const researchPaperVersionsRelations = relations(
  researchPaperVersions,
  ({ one, many }) => ({
    paper: one(researchPapers, {
      fields: [researchPaperVersions.paperId],
      references: [researchPapers.id],
    }),
    createdBy: one(users, {
      fields: [researchPaperVersions.createdById],
      references: [users.id],
    }),
    reviews: many(researchPaperReviews),
  })
);

export const researchPaperReviewsRelations = relations(
  researchPaperReviews,
  ({ one }) => ({
    paper: one(researchPapers, {
      fields: [researchPaperReviews.paperId],
      references: [researchPapers.id],
    }),
    version: one(researchPaperVersions, {
      fields: [researchPaperReviews.versionId],
      references: [researchPaperVersions.id],
    }),
    reviewer: one(users, {
      fields: [researchPaperReviews.reviewerUserId],
      references: [users.id],
    }),
  })
);

export const researchPaperCitationsRelations = relations(
  researchPaperCitations,
  ({ one }) => ({
    paper: one(researchPapers, {
      fields: [researchPaperCitations.paperId],
      references: [researchPapers.id],
    }),
    linkedSurvey: one(surveys, {
      fields: [researchPaperCitations.linkedSurveyId],
      references: [surveys.id],
    }),
    linkedReport: one(researchReports, {
      fields: [researchPaperCitations.linkedReportId],
      references: [researchReports.id],
    }),
  })
);

export const researchPaperCommentsRelations = relations(
  researchPaperComments,
  ({ one, many }) => ({
    paper: one(researchPapers, {
      fields: [researchPaperComments.paperId],
      references: [researchPapers.id],
    }),
    parent: one(researchPaperComments, {
      fields: [researchPaperComments.parentId],
      references: [researchPaperComments.id],
      relationName: "paperCommentThread",
    }),
    replies: many(researchPaperComments, { relationName: "paperCommentThread" }),
    author: one(users, {
      fields: [researchPaperComments.authorUserId],
      references: [users.id],
      relationName: "paperCommentAuthor",
    }),
    resolvedBy: one(users, {
      fields: [researchPaperComments.resolvedById],
      references: [users.id],
      relationName: "paperCommentResolver",
    }),
  })
);

export const workspaceTasksRelations = relations(workspaceTasks, ({ one }) => ({
  department: one(departments, {
    fields: [workspaceTasks.departmentId],
    references: [departments.id],
  }),
  project: one(researchProjects, {
    fields: [workspaceTasks.projectId],
    references: [researchProjects.id],
  }),
  paper: one(researchPapers, {
    fields: [workspaceTasks.paperId],
    references: [researchPapers.id],
  }),
  assignee: one(users, {
    fields: [workspaceTasks.assigneeUserId],
    references: [users.id],
    relationName: "taskAssignee",
  }),
  reporter: one(users, {
    fields: [workspaceTasks.reporterUserId],
    references: [users.id],
    relationName: "taskReporter",
  }),
}));

// ============================================================================
// IN-APP MESSAGING & NOTIFICATION PREFERENCES RELATIONS
// ============================================================================
export const conversationsRelations = relations(
  conversations,
  ({ one, many }) => ({
    organization: one(organizations, {
      fields: [conversations.organizationId],
      references: [organizations.id],
    }),
    department: one(departments, {
      fields: [conversations.departmentId],
      references: [departments.id],
    }),
    project: one(researchProjects, {
      fields: [conversations.projectId],
      references: [researchProjects.id],
    }),
    paper: one(researchPapers, {
      fields: [conversations.paperId],
      references: [researchPapers.id],
    }),
    createdBy: one(users, {
      fields: [conversations.createdById],
      references: [users.id],
    }),
    participants: many(conversationParticipants),
    messages: many(messages),
  })
);

export const conversationParticipantsRelations = relations(
  conversationParticipants,
  ({ one }) => ({
    conversation: one(conversations, {
      fields: [conversationParticipants.conversationId],
      references: [conversations.id],
    }),
    user: one(users, {
      fields: [conversationParticipants.userId],
      references: [users.id],
    }),
  })
);

export const messagesRelations = relations(messages, ({ one, many }) => ({
  conversation: one(conversations, {
    fields: [messages.conversationId],
    references: [conversations.id],
  }),
  sender: one(users, {
    fields: [messages.senderUserId],
    references: [users.id],
  }),
  replyTo: one(messages, {
    fields: [messages.replyToMessageId],
    references: [messages.id],
    relationName: "messageReplyThread",
  }),
  replies: many(messages, { relationName: "messageReplyThread" }),
  reactions: many(messageReactions),
}));

export const messageReactionsRelations = relations(
  messageReactions,
  ({ one }) => ({
    message: one(messages, {
      fields: [messageReactions.messageId],
      references: [messages.id],
    }),
    user: one(users, {
      fields: [messageReactions.userId],
      references: [users.id],
    }),
  })
);

export const notificationPreferencesRelations = relations(
  notificationPreferences,
  ({ one }) => ({
    user: one(users, {
      fields: [notificationPreferences.userId],
      references: [users.id],
    }),
  })
);

// ============================================================================
// RESEARCH ETHICS, IRB & INFORMED CONSENT RELATIONS
// ============================================================================
export const ethicsApprovalsRelations = relations(
  ethicsApprovals,
  ({ one, many }) => ({
    project: one(researchProjects, {
      fields: [ethicsApprovals.projectId],
      references: [researchProjects.id],
    }),
    country: one(countries, {
      fields: [ethicsApprovals.countryId],
      references: [countries.id],
    }),
    jurisdiction: one(regulatoryJurisdictions, {
      fields: [ethicsApprovals.jurisdictionId],
      references: [regulatoryJurisdictions.id],
    }),
    principalInvestigator: one(users, {
      fields: [ethicsApprovals.principalInvestigatorId],
      references: [users.id],
      relationName: "ethicsPrincipalInvestigator",
    }),
    ethicsOfficer: one(users, {
      fields: [ethicsApprovals.ethicsOfficerId],
      references: [users.id],
      relationName: "ethicsReviewOfficer",
    }),
    consentForms: many(consentForms),
  })
);

export const consentFormsRelations = relations(
  consentForms,
  ({ one, many }) => ({
    project: one(researchProjects, {
      fields: [consentForms.projectId],
      references: [researchProjects.id],
    }),
    survey: one(surveys, {
      fields: [consentForms.surveyId],
      references: [surveys.id],
    }),
    ethicsApproval: one(ethicsApprovals, {
      fields: [consentForms.ethicsApprovalId],
      references: [ethicsApprovals.id],
    }),
    records: many(consentRecords),
  })
);

export const consentRecordsRelations = relations(consentRecords, ({ one }) => ({
  consentForm: one(consentForms, {
    fields: [consentRecords.consentFormId],
    references: [consentForms.id],
  }),
  project: one(researchProjects, {
    fields: [consentRecords.projectId],
    references: [researchProjects.id],
  }),
  survey: one(surveys, {
    fields: [consentRecords.surveyId],
    references: [surveys.id],
  }),
  respondent: one(respondents, {
    fields: [consentRecords.respondentId],
    references: [respondents.id],
  }),
  user: one(users, {
    fields: [consentRecords.userId],
    references: [users.id],
  }),
  fieldAgent: one(fieldAgents, {
    fields: [consentRecords.fieldAgentId],
    references: [fieldAgents.id],
  }),
  proofAttachment: one(mediaAttachments, {
    fields: [consentRecords.proofAttachmentId],
    references: [mediaAttachments.id],
  }),
}));
