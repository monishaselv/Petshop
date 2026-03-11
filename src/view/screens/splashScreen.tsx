import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Dimensions,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { AppBoldText, AppRegularText } from '../components/AppText';
import { Appcolors } from '../../constants/AppColors';
import { AppStrings } from '../../constants/AppStrings';
import { AppButton } from '../components/AppButtons';

const { width, height } = Dimensions.get('window');

const BUBBLES: {
    emoji: string;
    size: number;
    bgColor: string;
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
    delay: number;
}[] = [
        {
            emoji: '🐱',
            size: 110,
            bgColor: '#EEE8FF',
            top: 80,
            left: -20,
            delay: 0,
        },
        {
            emoji: '🐶',
            size: 185,
            bgColor: '#E8F0FF',
            top: 60,
            left: width * 0.27,
            delay: 80,
        },
        {
            emoji: '🦜',
            size: 105,
            bgColor: '#FFF0E8',
            top: 85,
            right: -18,
            delay: 160,
        },
        {
            emoji: '🐰',
            size: 108,
            bgColor: '#E8FFF0',
            top: height * 0.27,
            left: -15,
            delay: 240,
        },
        {
            emoji: '🐹',
            size: 125,
            bgColor: '#FFE8F5',
            top: height * 0.3,
            right: -10,
            delay: 320,
        },
        {
            emoji: '🐥',
            size: 105,
            bgColor: '#DFF6FC',
            top: 280,
            left: width * 0.30,
            delay: 80,
        },
    ];

const FloatingBubble = ({
    emoji,
    size,
    bgColor,
    top,
    bottom,
    left,
    right,
    delay,
}: (typeof BUBBLES)[0]) => {
    const floatAnim = useRef(new Animated.Value(0)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 600,
            delay,
            useNativeDriver: true,
        }).start();

        Animated.loop(
            Animated.sequence([
                Animated.timing(floatAnim, {
                    toValue: -10,
                    duration: 2200 + delay * 2,
                    useNativeDriver: true,
                }),
                Animated.timing(floatAnim, {
                    toValue: 0,
                    duration: 2200 + delay * 2,
                    useNativeDriver: true,
                }),
            ]),
        ).start();
    }, []);

    return (
        <Animated.View
            style={[
                styles.bubble,
                {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    backgroundColor: bgColor,
                    top,
                    bottom,
                    left,
                    right,
                    opacity: fadeAnim,
                    transform: [{ translateY: floatAnim }],
                },
            ]}>
            <AppBoldText fontSize={size * 0.42}>
                {emoji}
            </AppBoldText>
        </Animated.View>
    );
};

const OnBoardingScreen = ({ navigation }: any) => {
    const slideAnim = useRef(new Animated.Value(40)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 700,
                delay: 300,
                useNativeDriver: true,
            }),
            Animated.spring(slideAnim, {
                toValue: 0,
                tension: 55,
                friction: 11,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <View style={styles.container}>
            <AppBoldText
                fontSize={18}
                fontType="poppins"
                textAlign="center"
                style={styles.appName}>
                {AppStrings.appName}
            </AppBoldText>
            <View style={styles.bubblesArea}>
                {BUBBLES.map((bubble, i) => (
                    <FloatingBubble key={i} {...bubble} />
                ))}
            </View>
            <Animated.View
                style={[
                    styles.bottomSection,
                    {
                        opacity: fadeAnim,
                        transform: [{ translateY: slideAnim }],
                    },
                ]}>
                <AppRegularText
                    fontSize={13}
                    color={Appcolors.grey}
                    textAlign="center"
                    style={styles.label}>
                    {AppStrings.meetNeeds}
                </AppRegularText>
                <View style={styles.headlineBlock}>
                    <AppBoldText
                        fontSize={34}
                        fontType="poppins"
                        textAlign="center"
                        color={Appcolors.black}>
                        {AppStrings.findUr}
                    </AppBoldText>
                    <AppBoldText
                        fontSize={34}
                        fontType="poppins"
                        textAlign="center"
                        color={Appcolors.grey}>
                        {AppStrings.furFav}
                    </AppBoldText>
                </View>
                <AppButton title={AppStrings.getStart} onPress={() => navigation?.navigate('HomeScreen')}></AppButton>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Appcolors.white,
        alignItems: 'center',
    },
    appName: {
        marginTop: 56,
        letterSpacing: 2,
        color: Appcolors.black,
    },
    bubblesArea: {
        flex: 1,
        width: '100%',
        position: 'relative',
    },
    bubble: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    bottomSection: {
        width: '100%',
        paddingHorizontal: 28,
        paddingBottom: 48,
        alignItems: 'center',
    },
    label: {
        marginBottom: 6,
        letterSpacing: 0.2,
    },
    headlineBlock: {
        alignItems: 'center',
        marginBottom: 32,
        marginTop: 4,
    },
    ctaButton: {
        width: '100%',
        backgroundColor: Appcolors.black,
        borderRadius: 50,
        paddingVertical: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default OnBoardingScreen;
