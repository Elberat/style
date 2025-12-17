// todo: remove mock functionality - this entire file should be replaced with real API data

export interface ClothingItem {
  id: string;
  userId: string;
  category: 'top' | 'bottom';
  type: 't-shirt' | 'shirt' | 'sweater' | 'hoodie' | 'jeans' | 'pants' | 'shorts' | 'skirt' | 'blouse' | 'dress-pants';
  color: string;
  colorHex: string;
  imageUrl: string;
  tags: string[];
  warmth: number;
  formality: number;
}

export interface Outfit {
  id: string;
  userId: string;
  top: ClothingItem;
  bottom: ClothingItem;
  weather: 'hot' | 'warm' | 'cool' | 'cold';
  mood: 'casual' | 'business' | 'sport' | 'evening';
  liked: boolean | null;
  createdAt: Date;
}

export const mockClothingItems: ClothingItem[] = [
  {
    id: '1',
    userId: '1',
    category: 'top',
    type: 't-shirt',
    color: 'white',
    colorHex: '#FFFFFF',
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    tags: ['casual', 'summer'],
    warmth: 1,
    formality: 1
  },
  {
    id: '2',
    userId: '1',
    category: 'top',
    type: 'shirt',
    color: 'blue',
    colorHex: '#3B82F6',
    imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=400&fit=crop',
    tags: ['business', 'formal'],
    warmth: 2,
    formality: 3
  },
  {
    id: '3',
    userId: '1',
    category: 'top',
    type: 'sweater',
    color: 'gray',
    colorHex: '#6B7280',
    imageUrl: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop',
    tags: ['casual', 'winter'],
    warmth: 3,
    formality: 2
  },
  {
    id: '4',
    userId: '1',
    category: 'top',
    type: 'hoodie',
    color: 'black',
    colorHex: '#1F2937',
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
    tags: ['sport', 'casual'],
    warmth: 3,
    formality: 1
  },
  {
    id: '5',
    userId: '1',
    category: 'bottom',
    type: 'jeans',
    color: 'blue',
    colorHex: '#1E40AF',
    imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
    tags: ['casual', 'everyday'],
    warmth: 2,
    formality: 1
  },
  {
    id: '6',
    userId: '1',
    category: 'bottom',
    type: 'pants',
    color: 'black',
    colorHex: '#111827',
    imageUrl: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=400&fit=crop',
    tags: ['business', 'formal'],
    warmth: 2,
    formality: 3
  },
  {
    id: '7',
    userId: '1',
    category: 'bottom',
    type: 'shorts',
    color: 'beige',
    colorHex: '#D4B896',
    imageUrl: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=400&fit=crop',
    tags: ['casual', 'summer'],
    warmth: 1,
    formality: 1
  },
  {
    id: '8',
    userId: '1',
    category: 'top',
    type: 'blouse',
    color: 'white',
    colorHex: '#FAFAFA',
    imageUrl: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=400&h=400&fit=crop',
    tags: ['business', 'elegant'],
    warmth: 1,
    formality: 3
  }
];

export const mockOutfits: Outfit[] = [
  {
    id: '1',
    userId: '1',
    top: mockClothingItems[0],
    bottom: mockClothingItems[4],
    weather: 'warm',
    mood: 'casual',
    liked: true,
    createdAt: new Date('2024-12-15')
  },
  {
    id: '2',
    userId: '1',
    top: mockClothingItems[1],
    bottom: mockClothingItems[5],
    weather: 'cool',
    mood: 'business',
    liked: true,
    createdAt: new Date('2024-12-14')
  },
  {
    id: '3',
    userId: '1',
    top: mockClothingItems[2],
    bottom: mockClothingItems[4],
    weather: 'cold',
    mood: 'casual',
    liked: true,
    createdAt: new Date('2024-12-13')
  }
];

export const colorOptions = [
  { name: 'black', hex: '#1F2937', label: 'Black' },
  { name: 'white', hex: '#FFFFFF', label: 'White' },
  { name: 'blue', hex: '#3B82F6', label: 'Blue' },
  { name: 'red', hex: '#EF4444', label: 'Red' },
  { name: 'green', hex: '#22C55E', label: 'Green' },
  { name: 'gray', hex: '#6B7280', label: 'Gray' },
  { name: 'beige', hex: '#D4B896', label: 'Beige' },
  { name: 'pink', hex: '#EC4899', label: 'Pink' }
];

export const moodOptions = [
  { value: 'casual', label: 'Casual', icon: 'Coffee' },
  { value: 'business', label: 'Business', icon: 'Briefcase' },
  { value: 'sport', label: 'Sport', icon: 'Dumbbell' },
  { value: 'evening', label: 'Evening', icon: 'Wine' }
];

export const weatherOptions = [
  { value: 'hot', label: 'Hot', temp: '>25C', icon: 'Sun' },
  { value: 'warm', label: 'Warm', temp: '15-25C', icon: 'CloudSun' },
  { value: 'cool', label: 'Cool', temp: '5-15C', icon: 'Cloud' },
  { value: 'cold', label: 'Cold', temp: '<5C', icon: 'Snowflake' }
];
