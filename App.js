import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as Notifications from "expo-notifications";

import LoginScreen from "./screens/LoginScreen";
import ProfileScreen from "./screens/ProfileScreen";
import GarageScreen from "./screens/GarageScreen";
import AddMotorcycleScreen from "./screens/AddMotorcycleScreen";
import MaintenanceListScreen from "./screens/MaintenanceListScreen";
import AddMaintenanceScreen from "./screens/AddMaintenanceScreen";
import ServiceRemindersScreen from "./screens/ServiceRemindersScreen";

import { registerForPushNotificationsAsync } from "./utils/notifications";

const Stack = createNativeStackNavigator();

export default function App() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    registerForPushNotificationsAsync();
  }, []);

  // Configure how notifications behave when received
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!token ? (
          <Stack.Screen
            name="Login"
            options={{ headerShown: false }}
          >
            {(props) => <LoginScreen {...props} onLogin={setToken} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Profile" options={{ title: "My Profile" }}>
              {(props) => (
                <ProfileScreen
                  {...props}
                  token={token}
                  onLogout={() => setToken(null)}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="Garage" options={{ title: "My Garage" }}>
              {(props) => <GarageScreen {...props} token={token} />}
            </Stack.Screen>

            <Stack.Screen
              name="AddMotorcycle"
              options={{ title: "Add Motorcycle" }}
            >
              {(props) => <AddMotorcycleScreen {...props} token={token} />}
            </Stack.Screen>

            <Stack.Screen
              name="MaintenanceList"
              options={{ title: "Maintenance Records" }}
            >
              {(props) => <MaintenanceListScreen {...props} token={token} />}
            </Stack.Screen>

            <Stack.Screen
              name="AddMaintenance"
              options={{ title: "Add Maintenance" }}
            >
              {(props) => <AddMaintenanceScreen {...props} token={token} />}
            </Stack.Screen>

            <Stack.Screen
              name="ServiceReminders"
              options={{ title: "Service Reminders" }}
            >
              {(props) => <ServiceRemindersScreen {...props} token={token} />}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}