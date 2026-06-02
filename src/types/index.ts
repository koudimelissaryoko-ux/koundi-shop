export interface Product {
  id: number;
  nameKey: string;      // Clé pour la traduction du nom (ex: "toteBag")
  descKey: string;      // Clé pour la traduction de la description
  price: number;        // Prix en FCFA
  image: string;        // Nom de fichier de l'image (ex: "ea11ab3dab11d16411008ef6d64a8ca13b9274e7.png")
  category: 'bags' | 'accessories' | 'clothing' | 'decor';
  tags: string[];       // Tags descriptifs (ex: ["upcyclé", "imprimé"])
  isUpcycled: boolean;
  isPopular: boolean;
  rating: number;       // Note moyenne (ex: 4.8)
  reviewsCount: number; // Nombre d'avis
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  items: CartItem[];
  total: number;
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  comment: string;
}
