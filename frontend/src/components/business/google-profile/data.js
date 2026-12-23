export const AI_STORAGE_KEY = "purple_business_gbp_ai_settings";

export const DEFAULT_AI_SETTINGS = {
  autoReply: false,
  autoUpdate: false,
};

export const OPTIMIZATION_CHECKLIST = [
  {
    id: "hours",
    title: "Confirm daily mall food court hours",
    points: 18,
  },
  {
    id: "menu",
    title: "Upload Kairo Sushi digital menu & price items",
    points: 22,
  },
  {
    id: "photos",
    title: "Add 5+ interior counter & dish photographs",
    points: 19,
  },
  {
    id: "reviews",
    title: "Reply to 4 unanswered customer reviews",
    points: 20,
  },
];

export const SAMPLE_REVIEWS = [
  {
    id: "rev-1",
    author: "Ananya R.",
    rating: 5,
    timeAgo: "2 days ago",
    text: "Fresh salmon sushi rolls right inside GSM Mall! Super quick counter service and clean packaging.",
    replied: false,
    aiDraft:
      "Thank you so much, Ananya! We're glad you enjoyed the fresh rolls and quick counter service at GSM Mall. Hope to serve you again soon!",
  },
  {
    id: "rev-2",
    author: "Rohan K.",
    rating: 5,
    timeAgo: "4 days ago",
    text: "Great value in ₹200–400 range. Spicy tuna maki was surprisingly crisp and flavorful.",
    replied: false,
    aiDraft:
      "Thanks for visiting Kairo Sushi, Rohan! Thrilled you loved the spicy tuna maki — see you on your next GSM Mall visit!",
  },
  {
    id: "rev-3",
    author: "Meera Nair",
    rating: 4,
    timeAgo: "5 days ago",
    text: "Good portions and polite staff. Evening weekend queue moves reasonably fast.",
    replied: false,
    aiDraft:
      "Appreciate the feedback, Meera! We're continually speeding up weekend counter handoffs so your next order is even faster.",
  },
  {
    id: "rev-4",
    author: "Vikram S.",
    rating: 5,
    timeAgo: "6 days ago",
    text: "Best spot on the 3rd floor food court when craving quick Japanese bowls.",
    replied: false,
    aiDraft:
      "That means a lot, Vikram! Thanks for making Kairo Sushi your go-to spot on the 3rd floor food court.",
  },
  {
    id: "rev-5",
    author: "Priya Deshmukh",
    rating: 5,
    timeAgo: "1 week ago",
    text: "Loved the California roll box and wasabi dip. Consistent quality every time.",
    replied: true,
    ownerReply:
      "Thank you, Priya! Consistency and fresh ingredients are always our top priority.",
  },
];

export const DEMO_HOURS = [
  { day: "Monday", hours: "11:00 AM – 10:30 PM" },
  { day: "Tuesday", hours: "11:00 AM – 10:30 PM" },
  { day: "Wednesday", hours: "11:00 AM – 10:30 PM" },
  { day: "Thursday", hours: "11:00 AM – 10:30 PM" },
  { day: "Friday", hours: "11:00 AM – 11:00 PM" },
  { day: "Saturday", hours: "11:00 AM – 11:00 PM" },
  { day: "Sunday", hours: "11:00 AM – 11:00 PM" },
];
