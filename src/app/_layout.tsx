import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { View } from "react-native";

export default function Layout() {
    return (
        <View style={{ flex: 1, backgroundColor: "rgba(255, 130, 1, 1.00)" }}>
            <SafeAreaView edges={["bottom", "left", "right", "top"]} style={{ flex: 1 }}>
                <Stack screenOptions={{ headerShown: false }}></Stack>
            </SafeAreaView>
        </View>
    );
}