export interface Product {
  category: 'Phones' | 'Laptops' | 'Monitors';
  name: string;
  price: number;
}

export interface Client {
  name: string;
  country: string;
  city: string;
  card: string;
  month: string;
  year: string;
}

export interface CheckoutData {
  products: Product[];
  client: Client;
}
