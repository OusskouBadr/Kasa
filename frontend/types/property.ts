export type Property = {
  id: string;
  slug: string;
  title: string;
  cover: string;
  location: string;
  price_per_night: number;
};

export type PropertyDetail = Property & {
  description: string | null;
  pictures: string[];
  equipments: string[];
  tags: string[];
  rating_avg: number | null;
  ratings_count: number;
  host?: {
    id: number;
    name: string;
    picture: string | null;
  };
};