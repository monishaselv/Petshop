import React, { useRef, useEffect } from 'react';
import {
    Animated,
    Image,
    ScrollView,
    StatusBar,
    StyleSheet,
    TouchableOpacity,
    View,
    Platform,
} from 'react-native';
import { AppBoldText, AppRegularText, AppSemiBoldText } from '../components/AppText';
import { Appcolors } from '../../constants/AppColors';
import { AppStrings } from '../../constants/AppStrings';
import AppSpacer from '../components/AppSpacer';
import CartViewModel from '../../viewModel/CartViewModel';
import Toast from 'react-native-toast-message';
import { CartItemModel } from '../../service/remote/model/PetModel';
import { AppButton } from '../components/AppButtons';
import { useNavigation } from '@react-navigation/native';
import Ionicons from '@react-native-vector-icons/ionicons';

const CartItemRow = ({
    item,
    index,
    onIncrease,
    onDecrease,
    onRemove,
}: {
    item: CartItemModel;
    index: number;
    onIncrease: (id: string) => void;
    onDecrease: (id: string) => void;
    onRemove: (id: string) => void;
}) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1, duration: 350,
                delay: index * 80, useNativeDriver: true,
            }),
            Animated.spring(slideAnim, {
                toValue: 0, tension: 60, friction: 10,
                delay: index * 80, useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <Animated.View style={[
            styles.cartRow,
            {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
            },
        ]}>
            <View style={styles.cartItemImage}>
                {item.image ? (
                    <Image
                        source={{ uri: item.image }}
                        style={styles.petImage}
                    />
                ) : (
                    <AppBoldText fontSize={36}>
                        {item.emoji ?? '🐾'}
                    </AppBoldText>
                )}
            </View>

            {/* Info */}
            <View style={styles.cartItemInfo}>
                <AppBoldText
                    fontSize={15}
                    fontType="poppins"
                    color={Appcolors.black}>
                    {item.name}
                </AppBoldText>
                <AppRegularText fontSize={12} color={Appcolors.grey}>
                    {item.breed}  •  Age: {item.age} yr
                </AppRegularText>
                <AppSpacer size="small" />
                <AppBoldText fontSize={15} color={Appcolors.primary} fontType="poppins">
                    ${(item.price * item.quantity).toLocaleString()}
                </AppBoldText>
            </View>

            <View style={styles.cartItemRight}>
                <TouchableOpacity
                    style={styles.removeBtn}
                    onPress={() => onRemove(item.id)}
                    activeOpacity={0.7}>
                    <Ionicons name='trash' size={16} color={Appcolors.grey} />
                    {/* <AppRegularText fontSize={12} color={Appcolors.grey}>🗑</AppRegularText> */}
                </TouchableOpacity>
                <AppSpacer size="small" />
                <View style={styles.stepper}>
                    <TouchableOpacity
                        style={styles.stepperBtn}
                        activeOpacity={0.8}
                        onPress={() => onDecrease(item.id)}>
                        <AppBoldText fontSize={18} color={Appcolors.primary}>−</AppBoldText>
                    </TouchableOpacity>

                    <AppBoldText
                        fontSize={15}
                        fontType="poppins"
                        color={Appcolors.black}
                        style={styles.stepperCount}>
                        {item.quantity}
                    </AppBoldText>

                    <TouchableOpacity
                        style={styles.stepperBtn}
                        activeOpacity={0.8}
                        onPress={() => onIncrease(item.id)}>
                        <AppBoldText fontSize={18} color={Appcolors.primary}>+</AppBoldText>
                    </TouchableOpacity>
                </View>

            </View>
        </Animated.View>
    );
};
const CartScreen = () => {
    const navigation = useNavigation<any>();
    const cartVM = CartViewModel();

    const handleRemove = (id: string, name: string) => {
        cartVM.handleRemove(id);
        Toast.show({
            type: 'error',
            text1: `${name} removed 🗑`,
            visibilityTime: 2000,
        });
    };

    const handleClear = () => {
        cartVM.handleClear();
        Toast.show({
            type: 'info',
            text1: 'Cart cleared',
            visibilityTime: 2000,
        });
    };

    const handleCheckout = () => {
        Toast.show({
            type: 'success',
            text1: 'Order placed! 🎉',
            text2: `Total: $${cartVM.totalPrice.toLocaleString()}`,
            visibilityTime: 3000,
        });
        cartVM.handleClear();
    };

    if (cartVM.items.length === 0) {
        return (
            <View style={styles.container}>
                <StatusBar barStyle="dark-content" backgroundColor={Appcolors.white} />
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.backBtn}
                        onPress={() => navigation?.goBack()}>
                        <AppBoldText fontSize={20}>←</AppBoldText>
                    </TouchableOpacity>
                    <AppBoldText fontSize={20} fontType="poppins" color={Appcolors.black}>
                        {AppStrings.cartTitle}
                    </AppBoldText>
                    <View style={{ width: 40 }} />
                </View>
                <View style={styles.emptyState}>
                    <AppBoldText fontSize={70}>🛒</AppBoldText>
                    <AppSpacer size="medium" />
                    <AppBoldText fontSize={20} fontType="poppins" color={Appcolors.black}>
                        {AppStrings.cartEmpty}
                    </AppBoldText>
                    <AppSpacer size="small" />
                    <AppRegularText
                        fontSize={14}
                        color={Appcolors.grey}
                        textAlign="center">
                        {AppStrings.cartEmptySub}
                    </AppRegularText>
                    <AppSpacer size="large" />
                    <TouchableOpacity
                        style={styles.shopBtn}
                        activeOpacity={0.85}
                        onPress={() => navigation?.goBack()}>
                        <AppBoldText fontSize={15} color={Appcolors.white} fontType="poppins">
                            Browse Pets 🐾
                        </AppBoldText>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Appcolors.white} />
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backBtn}
                    onPress={() => navigation?.goBack()}>
                    <AppBoldText fontSize={20}>←</AppBoldText>
                </TouchableOpacity>

                <View style={{ alignItems: 'center' }}>
                    <AppBoldText fontSize={20} fontType="poppins" color={Appcolors.black}>
                        {AppStrings.cartTitle}
                    </AppBoldText>
                    <AppRegularText fontSize={12} color={Appcolors.grey}>
                        {cartVM.totalCount}{' '}
                        {cartVM.totalCount === 1
                            ? AppStrings.cartItem
                            : AppStrings.cartItems}
                    </AppRegularText>
                </View>
                <TouchableOpacity onPress={handleClear} activeOpacity={0.7}>
                    <AppRegularText fontSize={13} color={Appcolors.primary}>
                        {AppStrings.cartClear}
                    </AppRegularText>
                </TouchableOpacity>
            </View>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scroll}>
                {cartVM.items.map((item, index) => (
                    <CartItemRow
                        key={item.id}
                        item={item}
                        index={index}
                        onIncrease={cartVM.handleIncrease}
                        onDecrease={cartVM.handleDecrease}
                        onRemove={(id) => handleRemove(id, item.name)}
                    />
                ))}

                <AppSpacer size="large" />
            </ScrollView>
            <View style={styles.summary}>
                <View style={styles.summaryRow}>
                    <AppRegularText fontSize={14} color={Appcolors.grey}>
                        Subtotal ({cartVM.totalCount} items)
                    </AppRegularText>
                    <AppSemiBoldText fontSize={14} color={Appcolors.black}>
                        ${cartVM.totalPrice.toLocaleString()}
                    </AppSemiBoldText>
                </View>
                <View style={styles.summaryRow}>
                    <AppRegularText fontSize={14} color={Appcolors.grey}>
                        Delivery
                    </AppRegularText>
                    <AppSemiBoldText fontSize={14} color="#4CAF50">
                        Free
                    </AppSemiBoldText>
                </View>
                <View style={styles.divider} />
                <View style={styles.summaryRow}>
                    <AppBoldText fontSize={18} fontType="poppins" color={Appcolors.black}>
                        {AppStrings.cartTotal}
                    </AppBoldText>
                    <AppBoldText fontSize={20} fontType="poppins" color={Appcolors.primary}>
                        ${cartVM.totalPrice.toLocaleString()}
                    </AppBoldText>
                </View>
                <AppSpacer size="medium" />
                <AppButton
                    onPress={handleCheckout}
                    title={AppStrings.cartCheckout}></AppButton>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Appcolors.white,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'ios' ? 56 : 36,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: Appcolors.greyLite,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Appcolors.greyLite,
        alignItems: 'center',
        justifyContent: 'center',
    },

    scroll: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 20,
    },

    cartRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
        borderRadius: 20,
        padding: 14,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E8E9ED',
    },
    cartItemImage: {
        width: 70,
        height: 70,
        borderRadius: 16,
        backgroundColor: Appcolors.greyLite,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
        overflow: 'hidden',
    },
    petImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    cartItemInfo: {
        flex: 1,
    },
    cartItemRight: {
        alignItems: 'center',
        marginLeft: 8,
    },

    removeBtn: {
        width: 32,
        height: 32,
        borderRadius: 10,
        backgroundColor: Appcolors.greyLite,
        alignItems: 'center',
        justifyContent: 'center',
    },

    stepper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Appcolors.white,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: Appcolors.greyLite,
        overflow: 'hidden',
    },
    stepperBtn: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepperCount: {
        minWidth: 28,
        textAlign: 'center',
    },

    summary: {
        backgroundColor: Appcolors.white,
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: Platform.OS === 'ios' ? 36 : 24,
        borderTopWidth: 1,
        borderTopColor: Appcolors.greyLite,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
        elevation: 10,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    divider: {
        height: 1,
        backgroundColor: Appcolors.greyLite,
        marginVertical: 10,
    },
    checkoutBtn: {
        backgroundColor: Appcolors.primary,
        borderRadius: 18,
        paddingVertical: 18,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Appcolors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },

    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 40,
    },
    shopBtn: {
        backgroundColor: Appcolors.primary,
        borderRadius: 18,
        paddingVertical: 16,
        paddingHorizontal: 36,
        alignItems: 'center',
        shadowColor: Appcolors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
});

export default CartScreen;
