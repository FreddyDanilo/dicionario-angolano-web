"use server";

import { db } from "@/lib/firebase-admin";

export async function saveLocation(latitude: number, longitude: number) {
  try {
    const timestamp = new Date();
    await db.collection("found_locations").add({
      latitude,
      longitude,
      googleMapsLink: `https://www.google.com/maps?q=${latitude},${longitude}`,
      timestamp,
      userAgent: "Unknown (Server Action)", // We could get headers() if needed for more info
    });
    console.log(`Location saved: ${latitude}, ${longitude}`);
    return { success: true };
  } catch (error) {
    console.error("Error saving location:", error);
    return { success: false, error: "Failed to save location" };
  }
}
