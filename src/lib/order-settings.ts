import { getPrisma } from "@/lib/db";

export type DeliveryZone = { province: string; district: string; municipality: string; feePaisa: number; enabled: boolean };
export type OrderSettings = { codEnabled: boolean; taxBasisPoints: number | null; deliveryZones: DeliveryZone[] };
export const defaultOrderSettings: OrderSettings = { codEnabled: false, taxBasisPoints: null, deliveryZones: [] };

export async function getOrderSettings(): Promise<OrderSettings> {
  const db = getPrisma(); if (!db) return defaultOrderSettings;
  try {
    const row = await db.siteSetting.findUnique({ where: { key: "order-settings" } });
    if (!row || !row.value || typeof row.value !== "object" || Array.isArray(row.value)) return defaultOrderSettings;
    const saved = row.value as Partial<OrderSettings>;
    return { codEnabled: saved.codEnabled === true, taxBasisPoints: Number.isInteger(saved.taxBasisPoints) && (saved.taxBasisPoints ?? -1) >= 0 ? saved.taxBasisPoints! : null, deliveryZones: Array.isArray(saved.deliveryZones) ? saved.deliveryZones : [] };
  } catch { return defaultOrderSettings; }
}

export function findDeliveryZone(settings: OrderSettings, address: Pick<DeliveryZone, "province" | "district" | "municipality">) {
  const normalized = (value: string) => value.trim().normalize("NFC").toLocaleLowerCase("ne-NP");
  return settings.deliveryZones.find((zone) => zone.enabled && normalized(zone.province) === normalized(address.province) && normalized(zone.district) === normalized(address.district) && normalized(zone.municipality) === normalized(address.municipality));
}
