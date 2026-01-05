
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Coffee' | 'Tea' | 'Pastries' | 'Brunch';
  image: string;
}

export interface RecommendationRequest {
  mood: string;
  preference: string;
  dietary: string;
}

export interface RecommendationResponse {
  suggestion: string;
  reasoning: string;
  pairing: string;
}
