import { relations } from "drizzle-orm";
import { pgTable, primaryKey, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

const timestamps = {
  updated_at: timestamp(),
  created_at: timestamp().defaultNow().notNull(),
}


export const usersTable = pgTable("users", {
  id: uuid().defaultRandom().primaryKey(),
  name: varchar({ length: 255 }).notNull(),
  surname: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  phone: varchar({ length: 255 }).notNull().unique(),
  password: varchar({ length: 255 }).notNull(),
  ...timestamps
});

export const usersRelations = relations(usersTable, ({ many }) => ({
  usersToPlatforms: many(usersToPlatforms),
  userPlatformPermissions: many(permissionsToUsersToPlatforms)
}))

export const roleTable = pgTable("roles", {
  id: uuid().defaultRandom().primaryKey(),
  name: varchar({ length: 255 }).notNull(),
  description: varchar({ length: 255 }),
  ...timestamps
});

export const permissionTable = pgTable("permissions", {
  id: uuid().defaultRandom().primaryKey(),
  key: varchar({ length: 255 }).notNull(),
  name: varchar({ length: 255 }).notNull(),
  description: varchar({ length: 255 }),
  ...timestamps
});


export const platformsTable = pgTable("platforms", {
  id: uuid().defaultRandom().primaryKey(),
  categoryId: uuid().notNull(),
  name: varchar({ length: 255 }).notNull(),
  description: varchar({ length: 255 }),

  ...timestamps
});

export const platformsRelations = relations(platformsTable, ({ many, one }) => ({
  usersToPlatforms: many(usersToPlatforms),
  platformCategory: one(platformCategories, {
    fields: [platformsTable.categoryId],
    references: [platformCategories.id]
  })
}))

export const platformCategories = pgTable("platform_categories", {
  id: uuid().defaultRandom().primaryKey(),
  name: varchar({ length: 255 }).notNull(),
  description: varchar({ length: 255 }),
  ...timestamps
});

export const usersToPlatforms = pgTable('users_to_platforms', {
  userId: uuid().notNull().references(() => usersTable.id),
  roleId: uuid().notNull().references(() => roleTable.id),
  platformId: uuid().notNull().references(() => platformsTable.id)
}, (t) => [primaryKey({ columns: [t.userId, t.roleId, t.platformId] })])


export const permissionsToUsersToPlatforms = pgTable('permissions_users_to_platforms', {
  permissionId: uuid().notNull().references(() => permissionTable.id),
  userId: uuid().notNull().references(() => usersTable.id),
  platformId: uuid().notNull().references(() => platformsTable.id)
}, (t) => [primaryKey({ columns: [t.permissionId, t.userId, t.platformId] })])


export const usersToPlatformsRelations = relations(usersToPlatforms, ({ one, many }) => ({
  permissions: many(permissionsToUsersToPlatforms),
  user: one(usersTable, {
    fields: [usersToPlatforms.userId],
    references: [usersTable.id]
  }),
  role: one(roleTable, {
    fields: [usersToPlatforms.roleId],
    references: [roleTable.id]
  }),
  platform: one(platformsTable, {
    fields: [usersToPlatforms.platformId],
    references: [platformsTable.id]
  })
}))

export const permissionsToUsersToPlatformsRelations = relations(permissionsToUsersToPlatforms, ({one})=>({
  permissions: one(permissionTable, {
    fields: [permissionsToUsersToPlatforms.permissionId],
    references: [permissionTable.id]
  }),
  user: one(usersTable, {
    fields: [permissionsToUsersToPlatforms.userId],
    references: [usersTable.id]
  }),
  platform: one(platformsTable, {
    fields: [permissionsToUsersToPlatforms.platformId],
    references: [platformsTable.id]
  })
}))

export const guestsTable = pgTable('guests', {
  id: uuid().defaultRandom().primaryKey(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull(),
  phone: varchar({ length: 50 }),
  ...timestamps
})

export const reservations = pgTable('reservations', {
  id: uuid().defaultRandom().primaryKey(),
  platform_id: uuid().notNull().references(()=>platformsTable.id),
  user_id: uuid().references(()=>usersTable.id),
  guest_id: uuid().references(()=>guestsTable.id),
  start_at: timestamp().notNull(),
  end_at: timestamp().notNull(),
  ...timestamps
})

export const refreshTokens = pgTable('refresh_tokens', {
  id: uuid().defaultRandom().primaryKey(),
  userId: uuid().notNull().references(()=>usersTable.id),
  token: varchar({length:255}).notNull().unique(),
  expiresAt: timestamp().notNull(),
  ...timestamps
})