import { useState } from 'react';
import { z } from 'zod';
import { submitPetApi } from '../service/remote/api/Api';
import { usePetStore, PetListItem } from '../store/usePetStore';
import { PickedImage } from '../hooks/useImagePicker';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

const petSchema = z.object({
    name: z.string().min(1, 'Pet name is required').max(30, 'Name too long'),
    breed: z.string().min(1, 'Breed is required').max(40, 'Breed too long'),
    age: z.string().min(1, 'Age is required')
        .refine(v => !isNaN(Number(v)) && Number(v) > 0, 'Enter a valid age'),
    price: z.string().min(1, 'Price is required')
        .refine(v => !isNaN(Number(v)) && Number(v) > 0, 'Enter a valid price'),
});

export type PetFormValues = {
    name: string; breed: string; age: string; price: string;
};

export type PetFormErrors = Partial<Record<keyof PetFormValues, string>>;

const AddPetViewModel = () => {
    const navigation = useNavigation<any>();
    const addPetToStore = usePetStore(state => state.addPet);

    const [values, setValues] = useState<PetFormValues>({ name: '', breed: '', age: '', price: '' });
    const [errors, setErrors] = useState<PetFormErrors>({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleChange = (field: keyof PetFormValues, value: string) => {
        setValues(prev => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
    };

    const validate = (): boolean => {
        const result = petSchema.safeParse(values);
        if (!result.success) {
            const fieldErrors: PetFormErrors = {};
            result.error.errors.forEach(err => {
                const field = err.path[0] as keyof PetFormValues;
                if (!fieldErrors[field]) fieldErrors[field] = err.message;
            });
            setErrors(fieldErrors);
            return false;
        }
        setErrors({});
        return true;
    };

    const submitPetDetails = async (
        image: PickedImage | null,
        navigation: any
    ) => {
        if (!image) { setApiError('Please upload a pet photo'); return; }
        if (!validate()) return;

        setLoading(true);
        setApiError(null);
        setSuccess(false);

        try {
            const response = await submitPetApi(values);
            console.log('submitPetApi response', response.status, response.data);

            if (response.status === 200 || response.status === 201) {
                const newPet: PetListItem = {
                    id: response.data.id?.toString() ?? Date.now().toString(),
                    name: values.name,
                    breed: values.breed,
                    age: values.age,
                    price: Number(values.price),
                    image: image.uri,
                    category: 'dog',
                    emoji: '🐾',
                };

                addPetToStore(newPet);
                setSuccess(true);
                setValues({ name: '', breed: '', age: '', price: '' });
                setErrors({});
                Toast.show({
                    type: 'success',
                    text1: 'Pet listed successfully! 🐾',
                    text2: `${values.name} is now available.`,
                    visibilityTime: 2500,
                });

                setTimeout(() => {
                    navigation.goBack();
                }, 500);
            }
        } catch (e: any) {
            console.error('submitPetApi error', e);
            setApiError(e?.message ?? 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setValues({ name: '', breed: '', age: '', price: '' });
        setErrors({});
        setApiError(null);
        setSuccess(false);
    };

    return {
        values, errors, loading, apiError, success,
        handleChange, submitPetDetails, resetForm,
    };
};

export default AddPetViewModel;