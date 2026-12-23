/**
 * Store facts — from Instagram @imari_ua («IMARI | Жіночий одяг», 1.1K, 104 posts). Bio: «SHOWROOM · м. Калуш,
 * Л. Українки, 14 · Пн-Нд 10:00–19:00 · 📦 Доставка в межах України · ↩️ Обмін та повернення · 💌 Замовлення в Direct ·
 * Засновниця: @ivanna_svyryd». Captions: «IMARI — виглядати дорого. Відчувати себе впевнено.», «Замовлення — у Direct».
 * No phone is published.
 */
export type Chat = "whatsapp" | "telegram" | "direct" | "viber";

export const site = {
  name: "IMARI",
  full: "IMARI — жіночий одяг",
  logoText: "IMARI",
  logo: "" as string,
  langs: ["ua"] as const,
  country: "UA" as "KZ" | "UA",
  currency: "₴",
  phone: "" as string,
  phoneHref: "" as string,
  phone2: "" as string,
  chat: "direct" as Chat,
  whatsapp: "" as string,
  telegram: "" as string,
  /** the brand's Telegram channel — none */
  channel: "" as string,
  instagram: "imari_ua",
  city: { ru: "Калуш" },
  address: { ru: "Калуш, просп. Лесі Українки, 14" } as { ru: string; kz?: string },
  hours: { ru: "Пн–Нд 10:00–19:00" } as { ru: string; kz?: string },
  mapUrl: "https://www.google.com/maps/search/?api=1&query=%D0%9A%D0%B0%D0%BB%D1%83%D1%88%2C+%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82+%D0%9B%D0%B5%D1%81%D1%96+%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D0%BA%D0%B8+14" as string,
  measure: false,
  sizeHelp: true,
  sizeWord: { ru: "Розмір" } as { ru: string; kz?: string },
  facetWord: { ru: "Тканина" } as { ru: string; kz?: string },
  unit: "item" as "thing" | "item",
  showSizeGuide: true,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3118",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const directUrl = `https://ig.me/m/${site.instagram}`;
export const channelUrl = site.channel ? `https://t.me/${site.channel}` : "";
export const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}` : "";
export const telegramUrl = site.telegram ? `https://t.me/${site.telegram}` : "";
export const viberUrl = site.phoneHref ? `viber://chat?number=${encodeURIComponent(site.phoneHref.replace("tel:", ""))}` : "";

/** the main chat link; WhatsApp can carry a prefilled text, the others open the chat (the text is copied first) */
export const chatUrl = site.chat === "whatsapp" ? whatsappUrl : site.chat === "telegram" ? telegramUrl : site.chat === "viber" ? viberUrl : directUrl;
export const chatName = site.chat === "whatsapp" ? "WhatsApp" : site.chat === "telegram" ? "Telegram" : site.chat === "viber" ? "Viber" : "Direct";
export const chatPrefill = site.chat === "whatsapp";
export const chatLink = (text: string) => (chatPrefill ? `${whatsappUrl}?text=${encodeURIComponent(text)}` : chatUrl);
