import React from 'react'
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native'
import { AppBoldText, AppRegularText, AppSemiBoldText } from './AppText'
import { Appcolors } from '../../constants/AppColors'
import Ionicons from '@react-native-vector-icons/ionicons'


interface AppButtonProps {
    title: string
    onPress: () => void
    style?: ViewStyle
    disabled?: boolean
    buttonColor?: string
    border?: boolean
    borderColor?: string
    textColor?: string
}
interface AppIconButtonProps {
    title: string
    onPress: () => void
    icon: React.ComponentProps<typeof Ionicons>['name']
    style?: ViewStyle
    disabled?: boolean
    buttonColor?: string
}
export const AppButton: React.FC<AppButtonProps> = ({
    title,
    onPress,
    style,
    disabled = false,
    buttonColor = Appcolors.black,
    border = false,
    textColor = Appcolors.white,
    borderColor = Appcolors.grey
}) => {
    return (
        <TouchableOpacity
            style={[styles.ctaButton, style, disabled && styles.disabled,
            { backgroundColor: buttonColor, borderWidth: border ? 0.5 : 0, borderColor: borderColor }]}
            activeOpacity={0.85}
            onPress={onPress}
            disabled={disabled}
        >
            <AppBoldText fontSize={16} color={textColor} fontType="inter">
                {title}
            </AppBoldText>
        </TouchableOpacity>
    )
}

export const AppIconButton: React.FC<AppIconButtonProps> = ({
    title,
    onPress,
    style,
    disabled = false,
    icon,
    buttonColor = Appcolors.black
}) => {
    return (
        <TouchableOpacity
            style={[styles.iconButton, style, disabled && styles.disabled, { backgroundColor: buttonColor }]}
            activeOpacity={0.85}
            onPress={onPress}
            disabled={disabled}
        >
            <Ionicons name={icon} size={22} color={Appcolors.primary} />
            <AppRegularText color={Appcolors.primary} fontType="inter">
                {title}
            </AppRegularText>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    ctaButton: {
        width: '100%',
        backgroundColor: Appcolors.black,
        borderRadius: 50,
        paddingVertical: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconButton: {
        width: '100%',
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'space-evenly',
        flexDirection: 'row',
        padding: 12,
        borderWidth: 0.5,
        borderColor: Appcolors.primary
    },
    disabled: {
        opacity: 0.5,
    },
})