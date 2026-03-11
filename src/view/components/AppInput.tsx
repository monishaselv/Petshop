import { Platform, StyleSheet, TextInput, View } from "react-native";
import { Appcolors } from "../../constants/AppColors";
import { AppRegularText, AppSemiBoldText } from "./AppText";

export const AppInput = ({
    label,
    placeholder,
    value,
    onChangeText,
    error,
    keyboardType = 'default',
}: {
    label: string;
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
    error?: string;
    keyboardType?: 'default' | 'numeric';
}) => (
    <View style={inputStyles.wrapper}>

        <AppSemiBoldText
            fontSize={13}
            color={Appcolors.greyDark}
            style={inputStyles.label}>
            {label}
        </AppSemiBoldText>

        <View style={[
            inputStyles.box,
            !!error && inputStyles.boxError,
        ]}>
            <TextInput
                placeholder={placeholder}
                placeholderTextColor={Appcolors.grey}
                value={value}
                onChangeText={onChangeText}
                keyboardType={keyboardType}
                style={inputStyles.input}
                autoCapitalize="none"
            />
        </View>

        {!!error && (
            <AppRegularText
                fontSize={12}
                color="#FF4444"
                style={inputStyles.errorText}>
                ⚠ {error}
            </AppRegularText>
        )}

    </View>
);

const inputStyles = StyleSheet.create({
    wrapper: {
        marginBottom: 16,
    },
    label: {
        marginBottom: 6,
    },
    box: {
        backgroundColor: Appcolors.white,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: Appcolors.borderGrey,
        paddingHorizontal: 16,
        paddingVertical: Platform.OS === 'ios' ? 14 : 4,
    },
    boxError: {
        borderColor: '#FF4444',
        backgroundColor: '#FFF5F5',
    },
    input: {
        fontSize: 14,
        color: Appcolors.black,
        fontFamily: 'Inter-Regular',
        padding: 0,
    },
    errorText: {
        marginTop: 4,
    },
});