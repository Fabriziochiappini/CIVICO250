import { 
  users, rooms, pricing, quotes,
  type User, type InsertUser,
  type Room, type InsertRoom,
  type Pricing, type InsertPricing,
  type Quote, type InsertQuote
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Room methods
  getAllRooms(): Promise<Room[]>;
  getRoomBySlug(slug: string): Promise<Room | undefined>;
  createRoom(room: InsertRoom): Promise<Room>;

  // Pricing methods
  getAllPricing(): Promise<(Pricing & { room: Room })[]>;
  getPricingByRoomAndSeason(roomId: number, season: string): Promise<Pricing | undefined>;
  updatePricing(roomId: number, season: string, pricePerNight: string): Promise<Pricing>;

  // Quote methods
  createQuote(quote: InsertQuote): Promise<Quote>;
  getAllQuotes(): Promise<Quote[]>;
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
    return await db.select().from(rooms).where(eq(rooms.isActive, true));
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
}

export const storage = new DatabaseStorage();
