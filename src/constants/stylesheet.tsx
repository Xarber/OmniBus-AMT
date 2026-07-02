import { StyleSheet } from "react-native";

export const headerStyles = StyleSheet.create({
    container: {
        flexDirection: "row",
        height: 60,
        backgroundColor: "rgba(255, 130, 1, 1.00)",
        alignItems: "center",
    },
    containerItem: {
        height: 60,
        width: 60,
        alignItems: "center",
        justifyContent: "center",
    },
    containerImage: {
        flex: 1,
        height: 32,
        resizeMode: "contain",
    }
});;

export const buttonsStyles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    button: {
        backgroundColor: "rgba(255, 130, 1, 1.00)",
        padding: 10,
        borderRadius: 5,
    },
    buttonIcon: {
        
    },
    buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center",
    },
});