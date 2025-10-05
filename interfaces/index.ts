export interface PropertyProps {
  name: string;
  description: string;
  image: string;
  rating: number;
  address: {
    city: string;
    country: string;
  };
  category: string[];
  price: number;
  reviews: {
    name: string;
    avatar: string;
    rating: number;
    comment: string;
  }[];
}
