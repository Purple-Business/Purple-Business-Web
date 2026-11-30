export const SAMPLE_PRODUCTS = [
  {
    id: "crunchy-tempura-maki",
    name: "Crunchy Tempura Maki",
    price: 349,
    currency: "₹",
    image: "/assets/app/business/catalog/product-1.jpg",
    category: "Sample Showcase Item",
    description:
      "Sample menu item imported from the Kairo Sushi Figma design until product catalog sync is connected.",
    isSample: true,
  },
];

export function formatPrice(item) {
  if (typeof item.price === "string") return item.price;
  if (typeof item.price === "number") {
    return `${item.currency || "₹"}${item.price}`;
  }
  return "";
}
