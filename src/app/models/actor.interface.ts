export interface SocialMedia {
  instagram: string;
  VK: string;
}

export interface Actor {
  id: number;
  name: string;
  bio: string;
  image: string;
  socialMedia: SocialMedia;
}