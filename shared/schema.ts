import { pgTable, text, serial, integer, boolean, timestamp, decimal, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("admin"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const rooms = pgTable("rooms", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 50 }).notNull().unique(),
  slug: varchar("slug", { length: 50 }).notNull().unique(),
  description: text("description").notNull(),
  shortDescription: text("short_description").notNull(),
  descriptionEn: text("description_en"),
  shortDescriptionEn: text("short_description_en"),
  descriptionDe: text("description_de"),
  shortDescriptionDe: text("short_description_de"),
  descriptionEs: text("description_es"),
  shortDescriptionEs: text("short_description_es"),
  maxGuests: integer("max_guests").notNull().default(2),
  amenities: text("amenities").array().notNull().default([]),
  images: text("images").array().notNull().default([]),
  bookingUrl: text("booking_url"),
  airbnbUrl: text("airbnb_url"),
  isActive: boolean("is_active").notNull().default(true),
});

export const pricing = pgTable("pricing", {
  id: serial("id").primaryKey(),
  roomId: integer("room_id").notNull().references(() => rooms.id),
  season: varchar("season", { length: 20 }).notNull(), // 'high' or 'low'
  pricePerNight: text("price_per_night").notNull(), // Now supports ranges like "70-85"
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const quotes = pgTable("quotes", {
  id: serial("id").primaryKey(),
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  checkIn: timestamp("check_in").notNull(),
  checkOut: timestamp("check_out").notNull(),
  guests: integer("guests").notNull(),
  preferredRoom: varchar("preferred_room", { length: 50 }),
  specialRequests: text("special_requests"),
  additionalServices: text("additional_services").array().default([]),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const breakfastImages = pgTable("breakfast_images", {
  id: serial("id").primaryKey(),
  filename: text("filename").notNull(),
  originalName: text("original_name").notNull(),
  description: text("description"),
  isActive: boolean("is_active").default(true),
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  guestName: text("guest_name").notNull(),
  email: text("email").notNull(),
  rating: integer("rating").notNull(), // 1-5 stars
  title: text("title").notNull(),
  comment: text("comment").notNull(),
  isApproved: boolean("is_approved").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const superAdminSettings = pgTable("super_admin_settings", {
  id: serial("id").primaryKey(),
  siteOffline: boolean("site_offline").default(false).notNull(),
  trackingCode: text("tracking_code"),
  bannerFooter: text("banner_footer"),
  bannerMidSite: text("banner_mid_site"),
  bannerMobileTop: text("banner_mobile_top"),
  bannerMobileMid1: text("banner_mobile_mid1"),
  bannerMobileMid2: text("banner_mobile_mid2"),
  bannerMobileBottom: text("banner_mobile_bottom"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const siteVisits = pgTable("site_visits", {
  id: serial("id").primaryKey(),
  ipAddress: text("ip_address").notNull(),
  userAgent: text("user_agent"),
  visitedAt: timestamp("visited_at").defaultNow().notNull(),
  sessionId: text("session_id").notNull(),
});



// Relations
export const roomsRelations = relations(rooms, ({ many }) => ({
  pricing: many(pricing),
}));

export const pricingRelations = relations(pricing, ({ one }) => ({
  room: one(rooms, {
    fields: [pricing.roomId],
    references: [rooms.id],
  }),
}));

// Schemas for validation
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertRoomSchema = createInsertSchema(rooms).omit({
  id: true,
});

export const insertPricingSchema = createInsertSchema(pricing).omit({
  id: true,
  updatedAt: true,
});

export const insertQuoteSchema = createInsertSchema(quotes).omit({
  id: true,
  createdAt: true,
  status: true,
}).extend({
  checkIn: z.string().transform((val) => new Date(val)),
  checkOut: z.string().transform((val) => new Date(val)),
});

export const insertBreakfastImageSchema = createInsertSchema(breakfastImages).omit({
  id: true,
  uploadedAt: true,
});

export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  createdAt: true,
  isApproved: true,
}).extend({
  rating: z.number().min(1).max(5),
  guestName: z.string().min(2, "Il nome deve essere di almeno 2 caratteri"),
  email: z.string().email("Email non valida"),
  title: z.string().min(5, "Il titolo deve essere di almeno 5 caratteri"),
  comment: z.string().min(10, "Il commento deve essere di almeno 10 caratteri"),
});

export const insertSiteSettingSchema = createInsertSchema(siteSettings).omit({
  id: true,
  updatedAt: true,
});

export const insertSuperAdminSettingSchema = createInsertSchema(superAdminSettings).omit({
  id: true,
  updatedAt: true,
});

export const insertSiteVisitSchema = createInsertSchema(siteVisits).omit({
  id: true,
  visitedAt: true,
});



export const updatePricingSchema = z.object({
  pricePerNight: z.string().transform((val) => parseFloat(val)),
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Room = typeof rooms.$inferSelect;
export type InsertRoom = z.infer<typeof insertRoomSchema>;

export type Pricing = typeof pricing.$inferSelect;
export type InsertPricing = z.infer<typeof insertPricingSchema>;

export type Quote = typeof quotes.$inferSelect;
export type InsertQuote = z.infer<typeof insertQuoteSchema>;

export type BreakfastImage = typeof breakfastImages.$inferSelect;
export type InsertBreakfastImage = z.infer<typeof insertBreakfastImageSchema>;

export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;

export type SiteSetting = typeof siteSettings.$inferSelect;
export type InsertSiteSetting = z.infer<typeof insertSiteSettingSchema>;

export type SuperAdminSetting = typeof superAdminSettings.$inferSelect;
export type InsertSuperAdminSetting = z.infer<typeof insertSuperAdminSettingSchema>;

export type SiteVisit = typeof siteVisits.$inferSelect;
export type InsertSiteVisit = z.infer<typeof insertSiteVisitSchema>;


