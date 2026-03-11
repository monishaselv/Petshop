import { useState } from 'react';
import { getDogImagesApi } from '../service/remote/api/Api';
import { usePetStore } from '../store/usePetStore';

const HomeViewModel = () => {
    const [dogImage, setDogImage] = useState<string | null>(null);
    const [imgLoading, setImgLoading] = useState(false);
    const [imgError, setImgError] = useState<string | null>(null);
    const setPets = usePetStore(state => state.setPets);
    const pets = usePetStore(state => state.pets);

    const getRandomDogsApi = async () => {
        setImgLoading(true);
        setImgError(null);
        try {
            const response = await getDogImagesApi();
            console.log('getRandomDogsApi', response.status, response.data);

            if (response.status === 200) {
                const url: string = response.data.message;
                setDogImage(url);
                const updated = pets.map((pet, index) =>
                    index === 0 ? { ...pet, image: url } : pet,
                );
                setPets(updated);
            }
        } catch (e) {
            console.error('getRandomDogsApi error', e);
            setImgError('Failed to fetch image');
        } finally {
            setImgLoading(false);
        }
    };

    return {
        dogImage,
        imgLoading,
        imgError,
        getRandomDogsApi,
    };
};

export default HomeViewModel;