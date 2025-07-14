import { 
  users, rooms, pricing, quotes, breakfastImages, reviews, siteSettings, superAdminSettings, siteVisits,
  type User, type InsertUser,
  type Room, type InsertRoom,
  type Pricing, type InsertPricing,
  type Quote, type InsertQuote,
  type BreakfastImage, type InsertBreakfastImage,
  type Review, type InsertReview,
  type SiteSetting, type InsertSiteSetting,
  type SuperAdminSetting, type InsertSuperAdminSetting,
  type SiteVisit, type InsertSiteVisit
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sql } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Room methods
  getAllRooms(): Promise<Room[]>;
  getRoomBySlug(slug: string): Promise<Room | undefined>;
  createRoom(room: InsertRoom): Promise<Room>;
  updateRoomImages(roomId: number, images: string[]): Promise<Room>;
  updateRoomBookingLinks(roomId: number, bookingUrl?: string, airbnbUrl?: string): Promise<Room>;

  // Pricing methods
  getAllPricing(): Promise<(Pricing & { room: Room })[]>;
  getPricingByRoomAndSeason(roomId: number, season: string): Promise<Pricing | undefined>;
  updatePricing(roomId: number, season: string, pricePerNight: string): Promise<Pricing>;

  // Quote methods
  createQuote(quote: InsertQuote): Promise<Quote>;
  getAllQuotes(): Promise<Quote[]>;

  // Breakfast image methods
  getAllBreakfastImages(): Promise<BreakfastImage[]>;
  createBreakfastImage(image: InsertBreakfastImage): Promise<BreakfastImage>;
  deleteBreakfastImage(id: number): Promise<void>;
  updateBreakfastImage(id: number, data: Partial<BreakfastImage>): Promise<BreakfastImage>;

  // Review methods
  getAllReviews(): Promise<Review[]>;
  getApprovedReviews(): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  approveReview(id: number): Promise<Review>;
  deleteReview(id: number): Promise<void>;

  // Site settings methods
  getSiteSetting(key: string): Promise<string | null>;
  updateSiteSetting(key: string, value: string): Promise<SiteSetting>;

  // Super admin settings methods
  getSuperAdminSettings(): Promise<SuperAdminSetting | null>;
  updateSuperAdminSettings(settings: Partial<SuperAdminSetting>): Promise<SuperAdminSetting>;

  // Site visits methods
  recordVisit(visit: InsertSiteVisit): Promise<SiteVisit>;
  getVisitCount(): Promise<number>;
  getUniqueVisitCount(): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getAllRooms(): Promise<Room[]> {
    return await db.select().from(rooms).where(eq(rooms.isActive, true)).orderBy(rooms.id);
  }

  async getRoomBySlug(slug: string): Promise<Room | undefined> {
    const [room] = await db.select().from(rooms).where(eq(rooms.slug, slug));
    return room || undefined;
  }

  async createRoom(insertRoom: InsertRoom): Promise<Room> {
    const [room] = await db
      .insert(rooms)
      .values(insertRoom)
      .returning();
    return room;
  }

  async updateRoomImages(roomId: number, images: string[]): Promise<Room> {
    const [room] = await db
      .update(rooms)
      .set({ images })
      .where(eq(rooms.id, roomId))
      .returning();
    return room;
  }

  async updateRoomBookingLinks(roomId: number, bookingUrl?: string, airbnbUrl?: string): Promise<Room> {
    const [room] = await db
      .update(rooms)
      .set({ bookingUrl, airbnbUrl })
      .where(eq(rooms.id, roomId))
      .returning();
    return room;
  }

  async getAllPricing(): Promise<(Pricing & { room: Room })[]> {
    return await db
      .select({
        id: pricing.id,
        roomId: pricing.roomId,
        season: pricing.season,
        pricePerNight: pricing.pricePerNight,
        updatedAt: pricing.updatedAt,
        room: rooms
      })
      .from(pricing)
      .innerJoin(rooms, eq(pricing.roomId, rooms.id));
  }

  async getPricingByRoomAndSeason(roomId: number, season: string): Promise<Pricing | undefined> {
    const [price] = await db
      .select()
      .from(pricing)
      .where(and(eq(pricing.roomId, roomId), eq(pricing.season, season)));
    return price || undefined;
  }

  async updatePricing(roomId: number, season: string, pricePerNight: string): Promise<Pricing> {
    const [updatedPricing] = await db
      .update(pricing)
      .set({ 
        pricePerNight, 
        updatedAt: new Date() 
      })
      .where(and(eq(pricing.roomId, roomId), eq(pricing.season, season)))
      .returning();
    
    if (!updatedPricing) {
      // Create new pricing if it doesn't exist
      const [newPricing] = await db
        .insert(pricing)
        .values({ roomId, season, pricePerNight })
        .returning();
      return newPricing;
    }
    
    return updatedPricing;
  }

  async createQuote(insertQuote: InsertQuote): Promise<Quote> {
    const [quote] = await db
      .insert(quotes)
      .values(insertQuote)
      .returning();
    return quote;
  }

  async getAllQuotes(): Promise<Quote[]> {
    return await db.select().from(quotes).orderBy(quotes.createdAt);
  }

  async getAllBreakfastImages(): Promise<BreakfastImage[]> {
    return await db.select().from(breakfastImages).where(eq(breakfastImages.isActive, true)).orderBy(breakfastImages.uploadedAt);
  }

  async createBreakfastImage(insertImage: InsertBreakfastImage): Promise<BreakfastImage> {
    const [image] = await db
      .insert(breakfastImages)
      .values(insertImage)
      .returning();
    return image;
  }

  async deleteBreakfastImage(id: number): Promise<void> {
    await db.update(breakfastImages)
      .set({ isActive: false })
      .where(eq(breakfastImages.id, id));
  }

  async updateBreakfastImage(id: number, data: Partial<BreakfastImage>): Promise<BreakfastImage> {
    const [image] = await db.update(breakfastImages)
      .set(data)
      .where(eq(breakfastImages.id, id))
      .returning();
    return image;
  }

  async getAllReviews(): Promise<Review[]> {
    return db.select().from(reviews).orderBy(desc(reviews.createdAt));
  }

  async getApprovedReviews(): Promise<Review[]> {
    return db.select().from(reviews).where(eq(reviews.isApproved, true)).orderBy(desc(reviews.createdAt));
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const [review] = await db
      .insert(reviews)
      .values(insertReview)
      .returning();
    return review;
  }

  async approveReview(id: number): Promise<Review> {
    const [review] = await db
      .update(reviews)
      .set({ isApproved: true })
      .where(eq(reviews.id, id))
      .returning();
    return review;
  }

  async deleteReview(id: number): Promise<void> {
    await db.delete(reviews).where(eq(reviews.id, id));
  }

  async getSiteSetting(key: string): Promise<string | null> {
    const [setting] = await db.select().from(siteSettings).where(eq(siteSettings.key, key));
    return setting?.value || null;
  }

  async updateSiteSetting(key: string, value: string): Promise<SiteSetting> {
    const [setting] = await db
      .insert(siteSettings)
      .values({ key, value })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: { value, updatedAt: new Date() }
      })
      .returning();
    return setting;
  }

  async getSuperAdminSettings(): Promise<SuperAdminSetting | null> {
    const [settings] = await db.select().from(superAdminSettings).limit(1);
    return settings || null;
  }

  async updateSuperAdminSettings(settings: Partial<SuperAdminSetting>): Promise<SuperAdminSetting> {
    const existingSettings = await this.getSuperAdminSettings();
    
    if (existingSettings) {
      const [updated] = await db
        .update(superAdminSettings)
        .set({ ...settings, updatedAt: new Date() })
        .where(eq(superAdminSettings.id, existingSettings.id))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(superAdminSettings)
        .values({ ...settings, updatedAt: new Date() })
        .returning();
      return created;
    }
  }

  async recordVisit(insertVisit: InsertSiteVisit): Promise<SiteVisit> {
    const [visit] = await db
      .insert(siteVisits)
      .values(insertVisit)
      .returning();
    return visit;
  }

  async getVisitCount(): Promise<number> {
    const result = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(siteVisits);
    return result[0]?.count || 0;
  }

  async getUniqueVisitCount(): Promise<number> {
    const result = await db
      .select({ count: sql<number>`COUNT(DISTINCT ${siteVisits.sessionId})` })
      .from(siteVisits);
    return result[0]?.count || 0;
  }
}

export const storage = new DatabaseStorage();
