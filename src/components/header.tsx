import { View, TouchableOpacity, Image } from "react-native";
import { headerStyles } from "../constants/stylesheet";
import { MaterialIcons } from "@expo/vector-icons";

export default function Header() {
    return (
        <View style={headerStyles.container}>
            <TouchableOpacity style={headerStyles.containerItem}>
                <MaterialIcons name="menu" size={30} color="white" />
            </TouchableOpacity>

            <Image source={require("@/assets/icons/amt_logo_white.png")} style={headerStyles.containerImage}/>

            <TouchableOpacity style={headerStyles.containerItem}>
                <MaterialIcons name="settings" size={30} color="white" />
            </TouchableOpacity>
        </View>
    );
}