/**
 * Single source of truth for FAQ Q&A copy.
 *
 * Both the rendered <FaqSection> accordion and the FAQPage JSON-LD on each
 * page pull from here, so the schema stays in sync with the visible answers.
 */

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "What is the Voulez Vous experience?",
    answer:
      "Voulez Vous is an immersive dinner show and nightlife experience where world-class dining, live performances, cabaret, and music come together in one unforgettable evening. The experience evolves throughout the night, seamlessly transitioning from elegant dining into high-energy celebration led by international DJs and immersive entertainment.",
  },
  {
    question: "What happens after the show?",
    answer:
      "The night at Voulez Vous continues long after the performances end, transforming into an energetic nightlife experience filled with music, cocktails, and unexpected moments. International DJs and immersive entertainment keep the atmosphere alive late into the night — because at Voulez Vous, anything can happen.",
  },
  {
    question: "What is the dress code?",
    answer:
      "Guests are encouraged to embrace elegant evening attire that reflects the glamorous and sophisticated atmosphere of Voulez Vous. While there isn’t a strict dress code, one of the reasons Voulez Vous is renowned is for its elegance and elevated sense of style.",
  },
  {
    question: "What food do you serve?",
    answer:
      "Voulez Vous offers Mediterranean-inspired cuisine elevated with bold international influences and premium seasonal ingredients. Signature selections may include lobster, Wagyu beef, caviar, red prawns, and refined specialties paired with curated cocktails, fine wines, and premium spirits.",
  },
  {
    question: "Do you cater to dietary requirements?",
    answer:
      "Yes, Voulez Vous gladly accommodates a variety of dietary preferences and allergies whenever possible. Guests are encouraged to notify the team in advance so the culinary experience can be tailored to their needs.",
  },
];

export const GIFT_CARD_FAQS: FaqItem[] = [
  {
    question: "Where can the gift card be redeemed?",
    answer:
      "Voulez-Vous gift cards are redeemable at both of our venues — Chicago (Willowbrook, IL) and Naples (Bonita Springs, FL) — for dinner shows, lounge service, private events, and most food & beverage spending.",
  },
  {
    question: "How long is the gift card valid?",
    answer:
      "Gift cards are valid for 24 months from the date of purchase. The expiry is printed on the card and included in the recipient email.",
  },
  {
    question: "What's the difference between digital and physical?",
    answer:
      "Digital eGift cards are delivered by email — instantly or on a date you choose — and can be redeemed by code at our venues. Physical cards are mailed in a luxury envelope and arrive within 5–7 business days within the US.",
  },
  {
    question: "Can the recipient use the card across multiple visits?",
    answer:
      "Yes. The card stores a balance that can be drawn down over multiple visits at either venue. Any remaining balance carries over until the expiry date.",
  },
  {
    question: "Is the card refundable?",
    answer:
      "Gift cards are non-refundable and cannot be exchanged for cash, except where required by law. Please double-check the recipient's details before completing your purchase.",
  },
  {
    question: "Lost or stolen cards?",
    answer:
      "We can reissue a card with an unused balance if you can verify the original purchase. Cards that have been redeemed in part will be reissued for the remaining balance only.",
  },
];
