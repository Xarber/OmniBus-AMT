import Header from "@/components/header";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { View, Text, TouchableOpacity } from "react-native";

export default function Home() {
    return (
        <View>
            <Header />
            <View style={{ height: 300, alignItems: "center", justifyContent: "center" }}>
                <Text>Maps aren't available PD &gt;:(</Text>
            </View>
            <View>
                <View>
                    <TouchableOpacity>
                        <MaterialIcons name="access-time" size={30} color="white" />
                        <Text>Orari</Text>
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <MaterialCommunityIcons name="badge-account-horizontal-outline" size={30} color="white" />
                        <Text>CityPass</Text>
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <MaterialIcons name="radar" size={30} color="white" />
                        <Text>Radar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <MaterialIcons name="star-outline" size={30} color="white" />
                        <Text>Preferiti</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}