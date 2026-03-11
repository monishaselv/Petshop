import { useRef, useEffect } from "react";
import { Animated, View, Image, TouchableOpacity, Dimensions, StyleSheet } from "react-native";
import { Appcolors } from "../../constants/AppColors";
import { PetListItem } from "../../store/usePetStore";
import { AppBoldText, AppRegularText } from "./AppText";


const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;
const CARD_COLORS = ['#FFF3E8', '#EEF3FF', '#F0FFF4', '#FFF0F5', '#F5F0FF', '#FFFBE8'];
export const PetCard = ({
    pet,
    index,
    onAddToCart,
}: {
    pet: PetListItem;
    index: number;
    onAddToCart: (pet: PetListItem) => void;
}) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.92)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1, duration: 400,
                delay: index * 80, useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1, tension: 60, friction: 10,
                delay: index * 80, useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <Animated.View style={[
            styles.card,
            {
                backgroundColor: CARD_COLORS[index % CARD_COLORS.length],
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
            },
        ]}>

            {/* Image or emoji */}
            <View style={styles.cardImageBox}>
                {pet.image ? (
                    <Image
                        source={{ uri: pet.image }}
                        style={styles.cardImage}
                    />
                ) : (
                    <AppBoldText fontSize={52}>{pet.emoji}</AppBoldText>
                )}
            </View>

            {/* Breed badge */}
            <View style={styles.breedBadge}>
                <AppRegularText fontSize={10} color={Appcolors.grey} numberOfLines={1}>
                    {pet.breed}
                </AppRegularText>
            </View>

            {/* Name + age */}
            <View style={styles.cardInfo}>
                <AppBoldText fontSize={15} fontType="poppins" color={Appcolors.black}>
                    {pet.name}
                </AppBoldText>
                <AppRegularText fontSize={12} color={Appcolors.grey}>
                    Age: {pet.age} yr
                </AppRegularText>
            </View>

            {/* Price + add to cart */}
            <View style={styles.cardBottom}>
                <AppBoldText fontSize={15} fontType="poppins" color="#Appcolors.primary">
                    ${pet.price}
                </AppBoldText>
                <TouchableOpacity
                    style={styles.addBtn}
                    activeOpacity={0.8}
                    onPress={() => onAddToCart(pet)}>
                    <AppBoldText fontSize={20} color={Appcolors.white}>+</AppBoldText>
                </TouchableOpacity>
            </View>

        </Animated.View>
    );
};

const styles = StyleSheet.create({
    card: {
        width: CARD_WIDTH,
        borderRadius: 20,
        padding: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.07,
        shadowRadius: 10,
        elevation: 4,
    },
    cardImageBox: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 90,
        marginBottom: 8,
    },
    cardImage: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
    breedBadge: {
        backgroundColor: 'rgba(255,255,255,0.7)',
        borderRadius: 8,
        paddingHorizontal: 8,
        paddingVertical: 3,
        alignSelf: 'flex-start',
        marginBottom: 8,
    },
    cardInfo: {
        gap: 2,
        marginBottom: 12,
    },
    cardBottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    addBtn: {
        width: 32,
        height: 32,
        borderRadius: 10,
        backgroundColor: Appcolors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
})