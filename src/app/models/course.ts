export interface Course {
  id: number;
  title: string;
  description: string;
  duration: string;
  category: string;
  price: number;
  instructorId: number;
  featured?: boolean;
}
