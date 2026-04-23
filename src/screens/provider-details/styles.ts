import { StyleSheet } from "react-native";
import { appColors } from "../../theme";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: appColors.background,
    },
    iconStyle: {
        height: 18,
        width: 18,
        resizeMode: 'contain',
        transform: [{ rotate: '90deg' }]
    },
});

export default styles;