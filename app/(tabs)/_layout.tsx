import { AppColors } from "@/core/theme/appColors";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  const tabIconColor = (focused: boolean) =>
    focused ? AppColors.purple : AppColors.black;
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: AppColors.lightGrey,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <AntDesign name="home" size={24} color={tabIconColor(focused)} />
          ),
        }}
      />
      <Tabs.Screen
        name="create"
        options={{
          tabBarIcon: ({ focused }) => (
            <AntDesign name="plus" size={24} color={tabIconColor(focused)} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ focused }) => (
            <MaterialIcons
              name="settings"
              size={24}
              color={tabIconColor(focused)}
            />
          ),
        }}
      />
    </Tabs>
  );
}
