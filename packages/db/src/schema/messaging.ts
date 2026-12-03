/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: IN-APP MESSAGING & NOTIFICATION PREFS (`messaging.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Powers real-time **In-App Messaging** across the portal—1:1 Direct Messages,
 *   Department Channels, Research Paper collaboration rooms, Project rooms, and
 *   Marketplace/Support threads—plus granular per-user **Notification Preferences**
 *   paired with `notifications` in `operations.ts`.
 *
 * WHY WE NEED THIS MODULE:
 *   - Employees, volunteers, field supervisors, peer reviewers, and vendors
 *     need fast, contextual in-portal messaging without fragmenting discussions
 *     into unmanaged WhatsApp groups or personal email threads.
 *   - Linking `conversations` optionally to `departmentId`, `projectId`, or
 *     `paperId` lets every Research Paper and Project open a built-in chat
 *     drawer with `@mentions`, file attachments, threaded replies, emoji
 *     reactions, and accurate per-user unread counters (`lastReadAt`).
 *   - `notification_preferences` prevents alert fatigue by letting each user
 *     control which events trigger in-app, email, SMS, WhatsApp, or push alerts.
 *
 * LIFECYCLE CLASSIFICATION:
 *   High-Velocity Collaboration & Real-Time State (NOT Frappe Submittable).
 *   Messages support user editing (`editedAt`) and soft deletion (`deletedAt`).
 * ============================================================================
 */

import {
  pgTable,
  text,
  varchar,
  boolean,
  timestamp,
  jsonb,
  uuid,
  index,
  uniqueIndex,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { organizations, users } from "./core";
import { researchProjects } from "./research";
import { departments } from "./workforce";
import { researchPapers } from "./research-workspace";
import {
  conversationRoleEnum,
  conversationTypeEnum,
  digestFrequencyEnum,
  messageTypeEnum,
  notificationChannelEnum,
} from "./enums";

/**
 * Conversations (`conversations`)
 *
 * WHAT: Chat threads & collaboration channels (1:1 DMs, group chats, department
 *       channels, project rooms, paper authoring rooms, and marketplace support).
 * WHY:  Stores denormalized `lastMessageAt` and `lastMessagePreview` so the
 *       portal sidebar inbox sorts and renders in a single indexed query.
 */
export const conversations = pgTable(
  "conversations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    conversationType: conversationTypeEnum("conversation_type")
      .default("DIRECT")
      .notNull(),
    title: text("title"),
    slug: text("slug").unique(),
    description: text("description"),
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "cascade",
    }),
    departmentId: uuid("department_id").references(() => departments.id, {
      onDelete: "set null",
    }),
    projectId: uuid("project_id").references(() => researchProjects.id, {
      onDelete: "set null",
    }),
    paperId: uuid("paper_id").references(() => researchPapers.id, {
      onDelete: "set null",
    }),
    isPrivate: boolean("is_private").default(true).notNull(),
    isArchived: boolean("is_archived").default(false).notNull(),
    createdById: text("created_by_id").references(() => users.id, {
      onDelete: "set null",
    }),
    lastMessageAt: timestamp("last_message_at", { withTimezone: true }),
    lastMessagePreview: text("last_message_preview"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_conversations_type").on(table.conversationType),
    index("idx_conversations_org").on(table.organizationId),
    index("idx_conversations_dept").on(table.departmentId),
    index("idx_conversations_project").on(table.projectId),
    index("idx_conversations_paper").on(table.paperId),
    index("idx_conversations_created_by").on(table.createdById),
    index("idx_conversations_last_msg").on(table.lastMessageAt),
  ]
);

/**
 * Conversation Participants (`conversation_participants`)
 *
 * WHAT: Active members of a conversation along with read cursors, mute & pin state.
 * WHY:  `lastReadAt` enables exact per-user unread badge counts across every
 *       channel and DM without storing separate read receipts for every message.
 */
export const conversationParticipants = pgTable(
  "conversation_participants",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    conversationId: uuid("conversation_id")
      .references(() => conversations.id, { onDelete: "cascade" })
      .notNull(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    role: conversationRoleEnum("role").default("MEMBER").notNull(),
    isMuted: boolean("is_muted").default(false).notNull(),
    isPinned: boolean("is_pinned").default(false).notNull(),
    lastReadAt: timestamp("last_read_at", { withTimezone: true }),
    joinedAt: timestamp("joined_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    leftAt: timestamp("left_at", { withTimezone: true }),
  },
  (table) => [
    uniqueIndex("idx_conv_participants_unique").on(
      table.conversationId,
      table.userId
    ),
    index("idx_conv_participants_user").on(table.userId),
  ]
);

/**
 * Messages (`messages`)
 *
 * WHAT: Individual messages inside a conversation supporting threaded replies,
 *       file attachments, `@mentions`, and embedded paper/task/poll cards.
 * WHY:  Composite index `(conversationId, createdAt)` makes cursor-based
 *       infinite scroll instantaneous even on long-running department channels.
 */
export const messages = pgTable(
  "messages",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    conversationId: uuid("conversation_id")
      .references(() => conversations.id, { onDelete: "cascade" })
      .notNull(),
    senderUserId: text("sender_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    /** Optional self-FK for Slack-style threaded replies. */
    replyToMessageId: uuid("reply_to_message_id").references(
      (): AnyPgColumn => messages.id,
      { onDelete: "set null" }
    ),
    messageType: messageTypeEnum("message_type").default("TEXT").notNull(),
    body: text("body").notNull(),
    /** Uploaded file attachments stored in private Supabase Storage. */
    attachments: jsonb("attachments")
      .$type<
        Array<{ url: string; fileName: string; mimeType: string; sizeBytes: number }>
      >()
      .default([])
      .notNull(),
    /** List of mentioned user IDs used to dispatch high-priority mention notifications. */
    mentionedUserIds: jsonb("mentioned_user_ids")
      .$type<string[]>()
      .default([])
      .notNull(),
    isPinned: boolean("is_pinned").default(false).notNull(),
    editedAt: timestamp("edited_at", { withTimezone: true }),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_messages_conv_created").on(table.conversationId, table.createdAt),
    index("idx_messages_sender").on(table.senderUserId),
    index("idx_messages_reply_to").on(table.replyToMessageId),
  ]
);

/**
 * Message Reactions (`message_reactions`)
 *
 * WHAT: Lightweight emoji reactions attached to in-app messages.
 * WHY:  Reduces noisy "+1" / "acknowledged" messages in busy research channels.
 */
export const messageReactions = pgTable(
  "message_reactions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    messageId: uuid("message_id")
      .references(() => messages.id, { onDelete: "cascade" })
      .notNull(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    emoji: varchar("emoji", { length: 32 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("idx_msg_reactions_unique").on(
      table.messageId,
      table.userId,
      table.emoji
    ),
    index("idx_msg_reactions_user").on(table.userId),
  ]
);

/**
 * Notification Preferences (`notification_preferences`)
 *
 * WHAT: Per-user delivery matrix controlling which notification categories fire
 *       on which channels (IN_APP, EMAIL, SMS, WHATSAPP, PUSH) and digest cadence.
 * WHY:  Pairs directly with `notifications` in `operations.ts` so employees,
 *       volunteers, and clients can tailor alerts (e.g. instant in-app for
 *       `@mentions` and peer-review assignments, daily email digest for announcements).
 */
export const notificationPreferences = pgTable(
  "notification_preferences",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    /** Event category (e.g. 'DIRECT_MESSAGE', 'MENTION', 'PAPER_REVIEW', 'TASK_ASSIGNED', 'JOB_APPLICATION', 'ANNOUNCEMENT', 'ORDER_UPDATE'). */
    category: varchar("category", { length: 64 }).notNull(),
    channel: notificationChannelEnum("channel").notNull(),
    enabled: boolean("enabled").default(true).notNull(),
    digestFrequency: digestFrequencyEnum("digest_frequency")
      .default("INSTANT")
      .notNull(),
    /** Optional quiet hours window in user's local timezone (e.g. `{ start: '22:00', end: '07:00', tz: 'Africa/Nairobi' }`). */
    quietHours: jsonb("quiet_hours")
      .$type<{ start?: string; end?: string; timezone?: string }>()
      .default({})
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("idx_notif_prefs_unique").on(
      table.userId,
      table.category,
      table.channel
    ),
  ]
);
