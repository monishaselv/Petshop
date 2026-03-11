import React from 'react';
import {
    Image,
    Modal,
    StyleSheet,
    TouchableOpacity,
    View,
    Dimensions,
} from 'react-native';
import { AppBoldText, AppRegularText, AppSemiBoldText } from './AppText';
import { Appcolors } from '../../constants/AppColors';
import { AppButton } from './AppButtons';

const { width } = Dimensions.get('window');

interface ImagePreviewDialogProps {
    visible: boolean;
    imageUri: string | null;
    onConfirm: () => void;
    onRetake: () => void;
    onClose: () => void;
}

export const ImagePreviewDialog = ({
    visible,
    imageUri,
    onConfirm,
    onRetake,
    onClose,
}: ImagePreviewDialogProps) => {
    if (!imageUri) return null;

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            statusBarTranslucent
            onRequestClose={onClose}>
            <TouchableOpacity
                style={styles.backdrop}
                activeOpacity={1}
                onPress={onClose}>
                <TouchableOpacity activeOpacity={1} style={styles.dialog}>
                    <View style={styles.dialogHeader}>
                        <AppBoldText color={Appcolors.black}>
                            Preview
                        </AppBoldText>
                        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                            <AppBoldText fontSize={16} color={Appcolors.grey}>✕</AppBoldText>
                        </TouchableOpacity>
                    </View>

                    <AppRegularText
                        fontSize={13}
                        color={Appcolors.grey}
                        style={styles.subtitle}>
                        Does this look good for your pet's profile?
                    </AppRegularText>
                    <View style={styles.imageWrapper}>
                        <Image
                            source={{ uri: imageUri }}
                            style={styles.previewImage}
                            resizeMode="cover"
                        />
                    </View>
                    <View style={styles.btnRow}>
                        <AppButton title={'Use Photo'} onPress={onConfirm}></AppButton>
                        <AppButton buttonColor={Appcolors.greyLite}
                            textColor={Appcolors.greyDark}
                            title={'Retake'} border onPress={onRetake}></AppButton>
                    </View>
                </TouchableOpacity>
            </TouchableOpacity>
        </Modal>
    );
};

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.55)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },

    dialog: {
        width: '100%',
        backgroundColor: Appcolors.white,
        borderRadius: 24,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 10,
    },
    dialogHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    closeBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Appcolors.greyLite,
        alignItems: 'center',
        justifyContent: 'center',
    },
    subtitle: {
        marginBottom: 16,
    },
    imageWrapper: {
        width: '100%',
        height: width * 0.9,
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: Appcolors.greyLite,
        marginBottom: 20,
    },
    previewImage: {
        width: '100%',
        height: '100%',
    },
    btnRow: {
        gap: 12,
    },
    btn: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnOutline: {
        borderWidth: 1.5,
        borderColor: '#FF6B6B',
        backgroundColor: '#FFF5F5',
    },
    btnFill: {
        backgroundColor: '#FF6B6B',
        shadowColor: '#FF6B6B',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
});