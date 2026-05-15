export type Category =
  | "green"
  | "oolong"
  | "black"
  | "herbal"
  | "accessories"
  | "gifts";

export interface WeightOption {
  grams: number;
  priceInCents: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription?: string;
  category: Category;
  images: string[];
  weightOptions: WeightOption[];
  inStock: boolean;
  featured: boolean;
  origin?: string;
  brewingNotes?: string;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  weightOption: WeightOption;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
}

export interface Collection {
  slug: Category;
  name: string;
  description: string;
  image: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalInCents: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  stripePaymentIntentId: string;
  shippingAddress: ShippingAddress;
  createdAt: string;
}

export interface ShippingAddress {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}
