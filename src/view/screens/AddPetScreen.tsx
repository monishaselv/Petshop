import React, { useEffect } from 'react';
import {
    ActivityIndicator,
    Image,
    KeyboardAvoidingView,
    Platform,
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
import AppSpacer from '../components/AppSpacer';
import { useImagePicker } from '../../hooks/useImagePicker';
import { ImagePreviewDialog } from '../components/AppDialogs';
import AddPetViewModel from '../../viewModel/AddPetViewModel';
import { AppInput } from '../components/AppInput';
import Toast from 'react-native-toast-message';
import { AppButton } from '../components/AppButtons';

const AddPetScreen = ({ navigation }: any) => {
    const useImg = useImagePicker();
    const addPetVM = AddPetViewModel();

    useEffect(() => {
        if (addPetVM.success) {
            useImg.clearImage();
            addPetVM.resetForm();
            Toast.show({
                type: 'success',
                text1: 'Pet listed successfully! 🐾',
                text2: 'Your pet is now available.',
                visibilityTime: 3000,
            });
        }
    }, [addPetVM.success]);
    useEffect(() => {
        if (addPetVM.apiError &&
            addPetVM.apiError !== 'Please upload a pet photo') {
            Toast.show({
                type: 'error',
                text1: 'Submission failed',
                text2: addPetVM.apiError,
                visibilityTime: 3000,
            });
        }
    }, [addPetVM.apiError]);

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

            <StatusBar barStyle="dark-content" backgroundColor={Appcolors.white} />

            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.scroll}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled">
                <View style={styles.header}>
                    <AppBoldText
                        fontSize={24}
                        fontType="poppins"
                        color={Appcolors.black}>
                        {AppStrings.addPet}
                    </AppBoldText>
                    <AppRegularText fontSize={13} color={Appcolors.grey}>
                        {AppStrings.addPetSubtitle}
                    </AppRegularText>
                </View>

                <AppSpacer size="medium" />
                <AppSpacer size="large" />
                <TouchableOpacity
                    style={[
                        styles.imagePicker,
                        !!useImg.image && styles.imagePickerFilled,
                        addPetVM.apiError === 'Please upload a pet photo' &&
                        styles.imagePickerError,
                    ]}
                    activeOpacity={0.8}
                    onPress={useImg.pickImage}>

                    {useImg.image ? (
                        <>
                            <Image
                                source={{ uri: useImg.image.uri }}
                                style={styles.previewImage}
                            />
                            <View style={styles.changeOverlay}>
                                <AppSemiBoldText fontSize={12} color={Appcolors.white}>
                                    {AppStrings.changePhoto}
                                </AppSemiBoldText>
                            </View>
                        </>
                    ) : (
                        <View style={styles.imagePickerInner}>
                            <AppBoldText fontSize={44}>📷</AppBoldText>
                            <AppSpacer size="small" />
                            <AppSemiBoldText fontSize={14} color={Appcolors.grey}>
                                {AppStrings.uploadPhoto}
                            </AppSemiBoldText>
                            <AppRegularText fontSize={12} color={Appcolors.iconGrey}>
                                {AppStrings.uploadPhotoSub}
                            </AppRegularText>
                        </View>
                    )}
                </TouchableOpacity>
                {addPetVM.apiError === 'Please upload a pet photo' && (
                    <AppRegularText
                        fontSize={12}
                        color="#FF4444"
                        style={styles.imageError}>
                        ⚠ Please upload a pet photo
                    </AppRegularText>
                )}

                <AppSpacer size="large" />
                <AppInput
                    label={AppStrings.petName + ' *'}
                    placeholder={AppStrings.petNameHolder}
                    value={addPetVM.values.name}
                    onChangeText={text => addPetVM.handleChange('name', text)}
                    error={addPetVM.errors.name}
                />
                <AppInput
                    label={AppStrings.breed + ' *'}
                    placeholder={AppStrings.breedHolder}
                    value={addPetVM.values.breed}
                    onChangeText={text => addPetVM.handleChange('breed', text)}
                    error={addPetVM.errors.breed}
                />

                {/* Age + Price side by side */}
                <View style={styles.row}>
                    <View style={styles.rowItem}>
                        <AppInput
                            label={AppStrings.age + ' *'}
                            placeholder={AppStrings.ageHolder}
                            value={addPetVM.values.age}
                            onChangeText={text => addPetVM.handleChange('age', text)}
                            keyboardType="numeric"
                            error={addPetVM.errors.age}
                        />
                    </View>

                    <View style={styles.rowSpacer} />

                    <View style={styles.rowItem}>
                        <AppInput
                            label={AppStrings.price + ' *'}
                            placeholder={AppStrings.priceHolder}
                            value={addPetVM.values.price}
                            onChangeText={text => addPetVM.handleChange('price', text)}
                            keyboardType="numeric"
                            error={addPetVM.errors.price}
                        />
                    </View>
                </View>
                <AppSpacer size="large" />

                <AppButton
                    buttonColor={Appcolors.primary}
                    textColor={Appcolors.white}
                    border
                    borderColor={Appcolors.primary}
                    title={AppStrings.submitPet} onPress={() => addPetVM.submitPetDetails(useImg.image, navigation)} >
                </AppButton>
                <AppSpacer size="large" />
            </ScrollView>
            <ImagePreviewDialog
                visible={useImg.previewVisible}
                imageUri={useImg.pendingImage?.uri ?? null}
                onConfirm={useImg.confirmImage}
                onRetake={useImg.retakeImage}
                onClose={useImg.closePreview}
            />

        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Appcolors.white,
    },
    scroll: {
        paddingHorizontal: 20,
        paddingTop: 56,
        paddingBottom: 60,
    },

    header: {
        gap: 6,
    },

    imagePicker: {
        width: '100%',
        height: 190,
        borderRadius: 20,
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: Appcolors.borderGrey,
        backgroundColor: '#F9FAFB',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    imagePickerFilled: {
        borderStyle: 'solid',
        borderColor: Appcolors.primary,
        borderWidth: 2,
    },
    imagePickerError: {
        borderColor: '#FF4444',
        backgroundColor: '#FFF5F5',
    },
    imagePickerInner: {
        alignItems: 'center',
        gap: 4,
    },
    previewImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    changeOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.45)',
        paddingVertical: 10,
        alignItems: 'center',
    },
    imageError: {
        marginTop: 6,
    },

    row: {
        flexDirection: 'row',
    },
    rowItem: {
        flex: 1,
    },
    rowSpacer: {
        width: 12,
    },

    submitBtn: {
        backgroundColor: '#FF6B6B',
        borderRadius: 18,
        paddingVertical: 18,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#FF6B6B',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    submitBtnDisabled: {
        opacity: 0.65,
    },
});

export default AddPetScreen;
