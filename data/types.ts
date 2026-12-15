export interface Client {
  name: string;
  country: string;
  city: string;
  card: string;
  month: string;
  year: string;
}

export interface CheckoutData {
  products: {
    phone: string;
    laptop: string;
  };
  client: Client;
}
