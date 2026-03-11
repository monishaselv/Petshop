import React from 'react';
import { Text, Platform, TextProps, TextStyle } from 'react-native';
import { Appcolors } from '../../constants/AppColors';

type FontType = 'poppins' | 'inter';

type Props = TextProps & {
    children: React.ReactNode;
    fontSize?: number;
    fontWeight?: TextStyle['fontWeight'];
    color?: string;
    textAlign?: TextStyle['textAlign'];
    maxLines?: number;
    fontType?: FontType;
    textDecorationLine?: TextStyle['textDecorationLine'];
    bgColor?: string;
};

// Font mapping utility
const getFontFamily = (
    fontType: FontType = 'poppins',
    weight?: TextStyle['fontWeight'],
) => {
    const fontMap: Record<FontType, Record<string, string>> = {
        poppins: {
            '300': 'Poppins-Light',
            '400': 'Poppins-Regular',
            '500': 'Poppins-Medium',
            '600': 'Poppins-SemiBold',
            '700': 'Poppins-Bold',
        },
        inter: {
            '300': Platform.OS === 'ios' ? 'Inter24pt-Light' : 'Inter-Light',
            '400': Platform.OS === 'ios' ? 'Inter24pt-Regular' : 'Inter-Regular',
            '500': Platform.OS === 'ios' ? 'Inter24pt-Medium' : 'Inter-Medium',
            '600': Platform.OS === 'ios' ? 'Inter24pt-SemiBold' : 'Inter-SemiBold',
            '700': Platform.OS === 'ios' ? 'Inter28pt-Bold' : 'Inter-Bold',
        },
    };

    const resolvedWeight = weight?.toString() ?? '400';
    return fontMap[fontType][resolvedWeight] || fontMap[fontType]['400'];
};


const buildStyle = (
    fontType: FontType,
    weight: any,
    fontSize: number,
    color: string,
    textAlign?: TextStyle['textAlign'],
    textDecorationLine?: TextStyle['textDecorationLine'],
): TextStyle => ({
    // fontSize,
    fontSize: fontSize,
    fontFamily: getFontFamily(fontType, weight),
    color,
    textAlign,
    textDecorationLine,
    letterSpacing: fontType === 'poppins' ? -0.3 : undefined,
});

export const AppRegularText = ({
    children,
    fontSize = Platform.OS === 'ios' ? 14 : 13,
    color = '#000',
    fontType = 'inter',
    textAlign,
    maxLines,
    textDecorationLine,
    style,
    numberOfLines,
    ellipsizeMode,
    ...rest
}: Props) => {
    return (
        <Text
            numberOfLines={numberOfLines}
            ellipsizeMode={ellipsizeMode}
            style={[
                buildStyle(
                    fontType,
                    '400',
                    fontSize,
                    color,
                    textAlign,
                    textDecorationLine,
                ),
                style,
            ]}
            {...rest}>
            {children}
        </Text>
    );
};

export const AppSemiBoldText = ({
    children,
    fontSize = Platform.OS === 'ios' ? 16 : 14,
    color = '#000',
    fontType = 'inter',
    fontWeight = '600',
    textAlign,
    maxLines,
    textDecorationLine,
    style,
    ...rest
}: Props) => {
    return (
        <Text
            numberOfLines={maxLines}
            style={[
                buildStyle(
                    fontType,
                    fontWeight,
                    fontSize,
                    color,
                    textAlign,
                    textDecorationLine,
                ),
                style,
            ]}
            {...rest}>
            {children}
        </Text>
    );
};
export const AppBolderText = ({
    children,
    fontSize = 15,
    color = '#000',
    fontType = 'inter',
    fontWeight = '700',
    textAlign,
    maxLines,
    textDecorationLine,
    style,
    ...rest
}: Props) => {
    return (
        <Text
            numberOfLines={maxLines}
            style={[
                buildStyle(
                    fontType,
                    fontWeight,
                    fontSize,
                    color,
                    textAlign,
                    textDecorationLine,
                ),
                style,
            ]}
            {...rest}>
            {children}
        </Text>
    );
};
export const AppBoldText = ({
    children,
    fontSize = 20,
    color = '#000',
    fontType = 'poppins',
    fontWeight = '700',
    textAlign,
    maxLines,
    textDecorationLine,
    style,
    ...rest
}: Props) => {
    return (
        <Text
            numberOfLines={maxLines}
            style={[
                buildStyle(
                    fontType,
                    fontWeight,
                    fontSize,
                    color,
                    textAlign,
                    textDecorationLine,
                ),
                style,
            ]}
            {...rest}>
            {children}
        </Text>
    );
};
