import { BetaAnalyticsDataClient } from "@google-analytics/data";
import serviceAccount from "@/angolino-app-83d2c-firebase-adminsdk-8qlyp-779a1cd13e.json";

const propertyId = process.env.NEXT_GA_PROPERTY_ID;

const analyticsDataClient = new BetaAnalyticsDataClient({
  credentials: {
    client_email: serviceAccount.client_email,
    private_key: serviceAccount.private_key,
  },
});

export async function getVisitorCount(): Promise<number> {
  if (!propertyId) {
    console.warn("GA4_PROPERTY_ID not set. Using default visitor count.");
    return 12000;
  }

  try {
    const [response] = await analyticsDataClient.runReport({
      property: `properties/${propertyId}`,
      dateRanges: [
        {
          startDate: "30daysAgo",
          endDate: "today",
        },
      ],
      metrics: [
        {
          name: "activeUsers",
        },
      ],
    });

    if (
      response &&
      response.rows &&
      response.rows.length > 0 &&
      response.rows[0].metricValues &&
      response.rows[0].metricValues.length > 0
    ) {
      const activeUsers = response.rows[0].metricValues[0].value;
      const parsedUsers = activeUsers ? parseInt(activeUsers) : 0;
      return Math.floor(parsedUsers / 1000) * 1000;
    }

    return 0;
  } catch (error) {
    console.error("Error fetching visitor count from GA4:", error);
    return 0;
  }
}
