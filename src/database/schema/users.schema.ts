import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  boolean,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),

  keycloakId: varchar('keycloak_id', {
    length: 255,
  })
    .notNull()
    .unique(),

  email: varchar('email', {
    length: 255,
  })
    .notNull()
    .unique(),

  username: varchar('username', {
    length: 50,
  })
    .notNull()
    .unique(),

  displayName: varchar('display_name', {
    length: 100,
  }).notNull(),

  bio: text('bio'),

  avatarKey: text('avatar_key'),

  coverKey: text('cover_key'),

  isActive: boolean('is_active').default(true).notNull(),

  createdAt: timestamp('created_at', {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp('updated_at', {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
