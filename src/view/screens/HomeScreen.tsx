import React, { useState, useEffect, useRef } from 'react';
import {
    Animated,
    Dimensions,
    FlatList,
    Image,
    ScrollView,
    StatusBar,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { AppBoldText, AppRegularText, AppSemiBoldText } from '../components/AppText';
import { Appcolors } from '../../constants/AppColors';
import { AppStrings } from '../../constants/AppStrings';
import { AppIconButton } from '../components/AppButtons';
import { AppImages } from '../../constants/AppImages';
import AppSpacer from '../components/AppSpacer';
import { ImagePreviewDialog } from '../components/AppDialogs';
import { useImagePicker } from '../../hooks/useImagePicker';
import HomeViewModel from '../../viewModel/HomeViewModel';
import { usePetStore, PetListItem } from '../../store/usePetStore';
import { useCartStore } from '../../store/useCartStore';
import Toast from 'react-native-toast-message';
import { PetCard } from '../components/AppContainers';
import Ionicons from '@react-native-vector-icons/ionicons';


const CATEGORIES = [
    { id: 'all', label: 'All', emoji: '🐾' },
    { id: 'dog', label: 'Dogs', emoji: '🐶' },
    { id: 'cat', label: 'Cats', emoji: '🐱' },
    { id: 'bird', label: 'Birds', emoji: '🦜' },
    { id: 'rabbit', label: 'Rabbits', emoji: '🐰' },
];

const HomeScreen = ({ navigation }: any) => {
    const homeModel = HomeViewModel();
    const useImg = useImagePicker();

    const pets = usePetStore(state => state.pets);
    const addToCart = useCartStore(state => state.addToCart);
    const totalCount = useCartStore(state => state.totalCount());

    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        homeModel.getRandomDogsApi();
    }, []);

    const handleAddToCart = (pet: PetListItem) => {
        addToCart({
            id: pet.id,
            name: pet.name,
            breed: pet.breed,
            age: pet.age,
            price: pet.price,
            image: pet.image,
            category: pet.category,
            emoji: pet.emoji,
            quantity: 1,
        });
        Toast.show({
            type: 'success',
            text1: `${pet.name} added to cart 🛒`,
            text2: `$${pet.price}`,
            visibilityTime: 2000,
        });
    };

    const filteredPets = pets.filter(pet => {
        const matchCat = activeCategory === 'all' || pet.category === activeCategory;
        const matchSearch = pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            pet.breed.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
    });

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Appcolors.white} />
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scroll}>
                <View style={styles.header}>
                    <View style={{ gap: 2 }}>
                        <AppRegularText fontSize={13} color={Appcolors.grey}>
                            Good morning 👋
                        </AppRegularText>
                        <AppBoldText fontSize={20} fontType="poppins" color={Appcolors.black}>
                            {AppStrings.findUrFriend}
                        </AppBoldText>
                    </View>
                    <TouchableOpacity
                        style={styles.cartBtn}
                        activeOpacity={0.8}
                        onPress={() => navigation?.navigate('CartScreen')}>
                        <Ionicons name='cart' size={20} color={Appcolors.black} />
                        {/* <AppBoldText fontSize={20}>🛒</AppBoldText> */}
                        {totalCount > 0 && (
                            <View style={styles.cartBadge}>
                                <AppBoldText fontSize={10} color={Appcolors.white}>
                                    {totalCount}
                                </AppBoldText>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>
                <View style={styles.searchBar}>
                    <AppRegularText fontSize={15}>🔍</AppRegularText>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search pets, breeds..."
                        placeholderTextColor={Appcolors.grey}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <AppRegularText fontSize={13} color={Appcolors.grey}>✕</AppRegularText>
                        </TouchableOpacity>
                    )}
                </View>
                <View style={styles.uploadCard}>
                    <View style={styles.textContainer}>
                        <AppBoldText fontSize={17} fontType="inter">
                            {AppStrings.perAdoptEasy}
                        </AppBoldText>
                        <View style={{ width: '70%' }}>
                            <AppIconButton
                                title={AppStrings.post}
                                buttonColor={Appcolors.white}
                                onPress={() => navigation.navigate('AddPetScreen')}
                                icon="camera-outline"
                            />
                        </View>
                    </View>
                    {/* {homeModel.dogImage ? (
                        <Image
                            source={AppImages.petDog}
                            style={styles.dogImg}
                        />
                    ) : ( */}
                    <Image source={AppImages.petDog} style={styles.dogImg} />

                </View>

                <AppSpacer size="large" />

                {/* ── Category chips ── */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoryContent}>
                    {CATEGORIES.map(cat => (
                        <TouchableOpacity
                            key={cat.id}
                            activeOpacity={0.8}
                            style={[
                                styles.chip,
                                activeCategory === cat.id && styles.chipActive,
                            ]}
                            onPress={() => setActiveCategory(cat.id)}>
                            <AppRegularText fontSize={14}>{cat.emoji}</AppRegularText>
                            <AppSemiBoldText
                                fontSize={13}
                                color={activeCategory === cat.id ? Appcolors.white : Appcolors.grey}>
                                {cat.label}
                            </AppSemiBoldText>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <AppSpacer size="small" />
                <View style={styles.sectionHeader}>
                    <AppBoldText fontSize={18} fontType="poppins" color={Appcolors.black}>
                        {activeCategory === 'all'
                            ? 'All Pets'
                            : CATEGORIES.find(c => c.id === activeCategory)?.label}
                    </AppBoldText>
                    <AppRegularText fontSize={13} color={Appcolors.grey}>
                        {filteredPets.length} found
                    </AppRegularText>
                </View>

                {/* ── Pet grid ── */}
                {filteredPets.length === 0 ? (
                    <View style={styles.emptyState}>
                        <AppBoldText fontSize={44}>🐾</AppBoldText>
                        <AppSpacer size="small" />
                        <AppRegularText
                            fontSize={14}
                            color={Appcolors.grey}
                            textAlign="center">
                            No pets found.{'\n'}Try a different search or category.
                        </AppRegularText>
                    </View>
                ) : (
                    <View style={styles.grid}>
                        {filteredPets.map((pet, i) => (
                            <PetCard
                                key={pet.id}
                                pet={pet}
                                index={i}
                                onAddToCart={handleAddToCart}
                            />
                        ))}
                    </View>
                )}

                <AppSpacer size="large" />

            </ScrollView>

            {/* ── Image preview dialog ── */}
            <ImagePreviewDialog
                visible={useImg.previewVisible}
                imageUri={useImg.pendingImage?.uri ?? null}
                onConfirm={useImg.confirmImage}
                onRetake={useImg.retakeImage}
                onClose={useImg.closePreview}
            />

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Appcolors.white,
    },
    scroll: {
        paddingBottom: 100,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 56,
        paddingBottom: 16,
    },
    cartBtn: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: Appcolors.white,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 4,
    },
    cartBadge: {
        position: 'absolute',
        top: -2,
        right: -2,
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: '#Appcolors.primary',
        alignItems: 'center',
        justifyContent: 'center',
    },

    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Appcolors.white,
        marginHorizontal: 20,
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
        marginBottom: 20,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: Appcolors.black,
        fontFamily: 'Inter-Regular',
        padding: 0,
    },

    uploadCard: {
        borderRadius: 20,
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E8E9ED',
        marginHorizontal: 20,
        flexDirection: 'row',
    },
    textContainer: {
        flex: 1,
        alignSelf: 'center',
        paddingVertical: 10,
        paddingHorizontal: 10,
        rowGap: 9,
        marginTop: 15,
        padding: 20,
    },
    dogImg: {
        height: 150,
        width: 150,
        resizeMode: 'contain',
        alignSelf: 'flex-end',
    },

    categoryContent: {
        paddingHorizontal: 20,
        gap: 10,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 50,
        backgroundColor: Appcolors.white,
        borderWidth: 1,
        borderColor: Appcolors.greyLite,
    },
    chipActive: {
        backgroundColor: Appcolors.primary,
        borderColor: Appcolors.primary,
    },

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 16,
    },

    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 16,
        gap: 12,
    },
    emptyState: {
        alignItems: 'center',
        paddingTop: 60,
    },
});

export default HomeScreen;
