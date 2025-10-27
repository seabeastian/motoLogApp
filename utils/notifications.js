import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import { Platform } from "react-native";

export async function registerForPushNotificationsAsync() {
  let token;

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      alert("Failed to get notification permissions!");
      return null;
    }

    token = (await Notifications.getExpoPushTokenAsync()).data;
  } else {
    alert("Must use a physical device for push notifications");
  }

  if (Platform.OS === "android") {
    Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
    });
  }

  return token;
}

export async function scheduleMaintenanceNotification(bikeName, dueDate) {
  const now = new Date();
  const target = new Date(dueDate);
  const delay = Math.max(target - now, 0);

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "🔧 Maintenance Reminder",
      body: `${bikeName} is due for service on ${dueDate}.`,
      sound: true,
    },
    trigger: delay > 0 ? { seconds: delay / 1000 } : null,
  });
}