import { useState } from 'react';
import {
    launchCamera,
    launchImageLibrary,
    ImagePickerResponse,
    Asset,
} from 'react-native-image-picker';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export interface PickedImage {
    uri: string;
    type: string;
    fileName: string;
}

export const useImagePicker = () => {
    const navigation = useNavigation<any>();
    const [image, setImage] = useState<PickedImage | null>(null);
    const [pendingImage, setPendingImage] = useState<PickedImage | null>(null);
    const [previewVisible, setPreviewVisible] = useState(false);

    const handleResponse = (response: ImagePickerResponse) => {
        if (response.didCancel) return;

        if (response.errorCode) {
            Alert.alert('Error', response.errorMessage ?? 'Image picker error');
            return;
        }

        const asset: Asset | undefined = response.assets?.[0];
        if (!asset?.uri) return;

        const picked: PickedImage = {
            uri: asset.uri,
            type: asset.type ?? 'image/jpeg',
            fileName: asset.fileName ?? 'pet_image.jpg',
        };

        setPendingImage(picked);
        setPreviewVisible(true);
    };

    const openCamera = () => {
        launchCamera(
            { mediaType: 'photo', quality: 0.8, saveToPhotos: false },
            handleResponse,
        );
    };

    const openGallery = () => {
        launchImageLibrary(
            { mediaType: 'photo', quality: 0.8, selectionLimit: 1 },
            handleResponse,
        );
    };

    const pickImage = () => {
        Alert.alert(
            'Upload Pet Photo',
            'Choose a source',
            [
                { text: '📷  Camera', onPress: openCamera },
                { text: '🖼️  Gallery', onPress: openGallery },
                { text: 'Cancel', style: 'cancel' },
            ],
        );
    };
    const confirmImage = () => {
        setImage(pendingImage);
        setPendingImage(null);
        setPreviewVisible(false);
    };

    const retakeImage = () => {
        setPendingImage(null);
        setPreviewVisible(false);
        setTimeout(pickImage, 300);
    };

    const closePreview = () => {
        setPendingImage(null);
        setPreviewVisible(false);
    };

    const clearImage = () => setImage(null);

    return {
        image,
        pendingImage,
        previewVisible,
        pickImage,
        confirmImage,
        retakeImage,
        closePreview,
        clearImage,
    };
};