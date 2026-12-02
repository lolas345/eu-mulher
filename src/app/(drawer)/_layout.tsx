import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: "#D9534F",
        drawerInactiveTintColor: "#E8A0A0",
        drawerActiveBackgroundColor: "#FCE1E1",
        drawerStyle: { backgroundColor: "#FFFCF7" },
        drawerLabelStyle: { fontFamily: "Poppins_600SemiBold", fontSize: 14 },
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          drawerLabel: "Início",
          drawerIcon: ({ color, size }: any) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="diario"
        options={{
          drawerLabel: "Diário Íntimo",
          drawerIcon: ({ color, size }: any) => (
            <Ionicons name="book-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="configuracao"
        options={{
          drawerLabel: "Configurações",
          drawerIcon: ({ color, size }: any) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="clinica"
        options={{
          drawerLabel: "Clínica",
          drawerIcon: ({ color, size }: any) => (
            <Ionicons name="fitness-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}
