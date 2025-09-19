import type { CardType } from "../enums/card";

interface BaseCard {
  title: string;
  tags?: string[];
}

// Forum post type
interface ForumCard extends BaseCard {
  type: CardType.FORUM;
  source: string;
  username: string;
  content: string;
}

// Product type
interface ProductCard extends BaseCard {
  type: CardType.PRODUCT;
  summary: string;
  image?: string;
}

// Research type
interface ResearchCard extends BaseCard {
  type: CardType.RESEARCH;
  source: string;
  snippet: string;
}

// Union type for all item types
export type CardProps = ForumCard | ProductCard | ResearchCard;
