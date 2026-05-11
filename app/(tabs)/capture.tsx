import { StyleSheet, Text, View } from 'react-native';

export default function Capture() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Capture Screen to be implemented</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#25292e",
        alignItems: "center",
        justifyContent: "center"
    },
    text: {
        color: "#fff",
    },
})