import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  gender: text("gender").notNull().$type<'male' | 'female'>(),
  favoriteColors: text("favorite_colors").array().default(sql`'{}'::text[]`),
  defaultWeather: text("default_weather").default('warm').$type<'hot' | 'warm' | 'cool' | 'cold'>(),
});

export const clothingItems = pgTable("clothing_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  category: text("category").notNull().$type<'top' | 'bottom'>(),
  type: text("type").notNull(),
  color: text("color").notNull(),
  colorHex: text("color_hex").notNull(),
  imageUrl: text("image_url").notNull(),
  warmth: integer("warmth").notNull().default(2),
  formality: integer("formality").notNull().default(2),
});

export const outfits = pgTable("outfits", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  topId: varchar("top_id").notNull().references(() => clothingItems.id, { onDelete: 'cascade' }),
  bottomId: varchar("bottom_id").notNull().references(() => clothingItems.id, { onDelete: 'cascade' }),
  weather: text("weather").notNull().$type<'hot' | 'warm' | 'cool' | 'cold'>(),
  mood: text("mood").notNull().$type<'casual' | 'business' | 'sport' | 'evening'>(),
  liked: boolean("liked"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// User schemas
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  password: true,
  gender: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Clothing item schemas
export const insertClothingItemSchema = createInsertSchema(clothingItems).omit({
  id: true,
});

export type InsertClothingItem = z.infer<typeof insertClothingItemSchema>;
export type ClothingItem = typeof clothingItems.$inferSelect;

// Outfit schemas
export const insertOutfitSchema = createInsertSchema(outfits).omit({
  id: true,
  createdAt: true,
});

export type InsertOutfit = z.infer<typeof insertOutfitSchema>;
export type Outfit = typeof outfits.$inferSelect;

// Full outfit with clothing items (for API responses)
export type OutfitWithItems = Outfit & {
  top: ClothingItem;
  bottom: ClothingItem;
};
