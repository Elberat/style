import { 
  type User, type InsertUser,
  type ClothingItem, type InsertClothingItem,
  type Outfit, type InsertOutfit, type OutfitWithItems,
  users, clothingItems, outfits
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserPreferences(id: string, favoriteColors: string[], defaultWeather: string): Promise<User | undefined>;
  
  // Clothing items
  getClothingItems(userId: string): Promise<ClothingItem[]>;
  getClothingItem(id: string): Promise<ClothingItem | undefined>;
  createClothingItem(item: InsertClothingItem): Promise<ClothingItem>;
  deleteClothingItem(id: string): Promise<void>;
  
  // Outfits
  getOutfits(userId: string): Promise<OutfitWithItems[]>;
  getOutfit(id: string): Promise<OutfitWithItems | undefined>;
  createOutfit(outfit: InsertOutfit): Promise<Outfit>;
  updateOutfitLiked(id: string, liked: boolean | null): Promise<Outfit | undefined>;
  deleteOutfit(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUserPreferences(id: string, favoriteColors: string[], defaultWeather: string): Promise<User | undefined> {
    const [user] = await db.update(users)
      .set({ favoriteColors, defaultWeather: defaultWeather as User['defaultWeather'] })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  // Clothing items
  async getClothingItems(userId: string): Promise<ClothingItem[]> {
    return db.select().from(clothingItems).where(eq(clothingItems.userId, userId));
  }

  async getClothingItem(id: string): Promise<ClothingItem | undefined> {
    const [item] = await db.select().from(clothingItems).where(eq(clothingItems.id, id));
    return item;
  }

  async createClothingItem(item: InsertClothingItem): Promise<ClothingItem> {
    const [clothingItem] = await db.insert(clothingItems).values(item).returning();
    return clothingItem;
  }

  async deleteClothingItem(id: string): Promise<void> {
    await db.delete(clothingItems).where(eq(clothingItems.id, id));
  }

  // Outfits
  async getOutfits(userId: string): Promise<OutfitWithItems[]> {
    const userOutfits = await db.select()
      .from(outfits)
      .where(eq(outfits.userId, userId))
      .orderBy(desc(outfits.createdAt));
    
    const result: OutfitWithItems[] = [];
    for (const outfit of userOutfits) {
      const [top] = await db.select().from(clothingItems).where(eq(clothingItems.id, outfit.topId));
      const [bottom] = await db.select().from(clothingItems).where(eq(clothingItems.id, outfit.bottomId));
      if (top && bottom) {
        result.push({ ...outfit, top, bottom });
      }
    }
    return result;
  }

  async getOutfit(id: string): Promise<OutfitWithItems | undefined> {
    const [outfit] = await db.select().from(outfits).where(eq(outfits.id, id));
    if (!outfit) return undefined;
    
    const [top] = await db.select().from(clothingItems).where(eq(clothingItems.id, outfit.topId));
    const [bottom] = await db.select().from(clothingItems).where(eq(clothingItems.id, outfit.bottomId));
    if (!top || !bottom) return undefined;
    
    return { ...outfit, top, bottom };
  }

  async createOutfit(outfit: InsertOutfit): Promise<Outfit> {
    const [newOutfit] = await db.insert(outfits).values(outfit).returning();
    return newOutfit;
  }

  async updateOutfitLiked(id: string, liked: boolean | null): Promise<Outfit | undefined> {
    const [outfit] = await db.update(outfits)
      .set({ liked })
      .where(eq(outfits.id, id))
      .returning();
    return outfit;
  }

  async deleteOutfit(id: string): Promise<void> {
    await db.delete(outfits).where(eq(outfits.id, id));
  }
}

export const storage = new DatabaseStorage();
