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

// Anchor each Chicago calendar day at UTC noon, away from DST transitions.
export function shopDayAnchor(now: Date): Date {
  const day = new Intl.DateTimeFormat("sv-SE", { timeZone: SHOP_CONFIG.timeZone }).format(now);
  return new Date(day + "T12:00:00Z");
}

export function minutesSinceMidnight(slot: string): number {
  const [hour, minute, period] = slot.split(/[:\s]+/);
  return (Number(hour) % 12 + (period === "PM" ? 12 : 0)) * 60 + Number(minute);
}

// All preview slots occur after the Chicago clock change on transition days.
export function shopSlotStart(day: Date, slot: string): Date {
  const anchorMinutes = minutesSinceMidnight(formatShopTime(day.toISOString()));
  return new Date(day.getTime() + (minutesSinceMidnight(slot) - anchorMinutes) * 60000);
}
