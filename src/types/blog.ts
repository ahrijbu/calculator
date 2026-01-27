export interface FeatureItemData {
  title: string;
  description: string;
}

export interface ContentBlock {
  type: 'paragraph' | 'heading' | 'image' | 'list' | 'features' | 'protip' | 'sections';
  content?: string;
  src?: string;
  alt?: string;
  items?: string[] | FeatureItemData[];
  heading?: string;
  sections?: {
    title: string;
    whatItIs: string;
    howToDoIt: string;
  }[];
  images?: {
    src: string;
    alt: string;
    className?: string;
  }[];
}

export interface StepData {
  number: number;
  title: string;
  content: ContentBlock[];
}

export interface BlogData {
  bannerImage: string;
  title: string;
  authorName: string;
  authorAvatar: string;
  steps: StepData[];
  disclaimer?: string;
}
