import { SHOP_CONFIG } from "../config/shop.config";

/**
 * Format any ISO timestamp into canonical shop IANA timezone time (e.g. 10:30 AM)
 */
export function formatShopTime(isoString: string, timeZone: string = SHOP_CONFIG.timeZone): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(isoString));
  } catch {
    const d = new Date(isoString);
    return `${d.getHours() % 12 || 12}:${d.getMinutes().toString().padStart(2, "0")} ${d.getHours() >= 12 ? "PM" : "AM"}`;
  }
}

/**
 * Format date for calendar header (e.g. "Tuesday, Nov 14")
 */
export function formatShopDate(date: Date, timeZone: string = SHOP_CONFIG.timeZone): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "short",
      month: "short",
      day: "numeric",
    }).format(date);
  } catch {
    return date.toDateString();
  }
}

/**
 * Format single day pill (e.g. "Wed", "15")
 */
export function getDayPillDetails(date: Date, timeZone: string = SHOP_CONFIG.timeZone): { dayName: string; dayNumber: string; isToday: boolean } {
  const now = new Date();
  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const dayName = new Intl.DateTimeFormat("en-US", { timeZone, weekday: "short" }).format(date);
  const dayNumber = new Intl.DateTimeFormat("en-US", { timeZone, day: "numeric" }).format(date);

  return { dayName, dayNumber, isToday };
}
