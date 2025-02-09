// import * as Notifications from "expo-notifications";
// import { getRandomWord } from "@/data-access/get-random-word";
// import { router } from "expo-router";

// Notifications.setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowAlert: true,
//     shouldPlaySound: true,
//     shouldSetBadge: true,
//   }),
// });

// interface ScheduleNotification {
//   word: string;
//   hour: number;
//   minute: number;
//   isMorning: boolean;
// }

// const scheduleNotification = async ({
//   word,
//   hour,
//   minute,
//   isMorning,
// }: ScheduleNotification) => {
//   const title = isMorning ? "Bom Dia 🌞" : "Boa Noite 🌙";
//   const subtitle = isMorning
//     ? "Aprenda e compartilhe com os amigos!"
//     : "Aprendizado para encerrar o dia!";
//   const body = isMorning
//     ? `A palavra do dia é: ${word}`
//     : `A palavra da noite é: ${word}`;

//   await Notifications.scheduleNotificationAsync({
//     content: {
//       title,
//       subtitle,
//       body,
//       data: { word },
//     },
//     trigger: { hour, minute, repeats: true },
//   });
// };

// export const setupNotifications = async () => {
//   const { status } = await Notifications.requestPermissionsAsync();

//   if (status !== "granted") {
//     console.log("Permissão para notificações não concedida.");
//     return;
//   }

//   await Notifications.cancelAllScheduledNotificationsAsync();

//   const { word: wordInTheMorning } = getRandomWord();
//   const { word: wordInTheEvening } = getRandomWord();

//   await scheduleNotification({
//     word: wordInTheMorning,
//     hour: 8,
//     minute: 0,
//     isMorning: true,
//   });

//   await scheduleNotification({
//     word: wordInTheEvening,
//     hour: 18,
//     minute: 0,
//     isMorning: false,
//   });
// };

// export const setupNotificationListeners = async () => {
//   Notifications.addNotificationResponseReceivedListener((response) => {
//     handleNotificationResponse(response);
//   });

//   const lastNotificationResponse =
//     await Notifications.getLastNotificationResponseAsync();
//   if (lastNotificationResponse) {
//     handleNotificationResponse(lastNotificationResponse);
//   }
// };

// const handleNotificationResponse = (
//   response: Notifications.NotificationResponse,
// ) => {
//   const {
//     data: { word },
//   } = response.notification.request.content;
//   router.navigate(`/word/${word}`);
// };
