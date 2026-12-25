import { pgTable, serial, text, integer, jsonb, timestamp, boolean } from "drizzle-orm/pg-core";

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().default("Student"),
  goal: text("goal").default("Life Mastery"),
  level: text("level").default("beginner"),
  xp: integer("xp").default(0),
  streak: integer("streak").default(0),
  settings: jsonb("settings").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const progressEvents = pgTable("progress_events", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id").references(() => profiles.id),
  category: text("category").notNull(),
  title: text("title").notNull(),
  xp: integer("xp").default(10),
  date: text("date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const missions = pgTable("missions", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id").references(() => profiles.id),
  date: text("date").notNull(),
  category: text("category").notNull(),
  title: text("title").notNull(),
  done: boolean("done").default(false),
  xp: integer("xp").default(20),
});

export const libraryProgress = pgTable("library_progress", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id").references(() => profiles.id),
  bookId: text("book_id").notNull(),
  progress: integer("progress").default(0),
  bookmarked: boolean("bookmarked").default(false),
  notes: text("notes").default(""),
});

export const dietPlans = pgTable("diet_plans", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id").references(() => profiles.id),
  date: text("date").notNull(),
  plan: jsonb("plan").default({}),
});

export const coachMessages = pgTable("coach_messages", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id").references(() => profiles.id),
  role: text("role").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
