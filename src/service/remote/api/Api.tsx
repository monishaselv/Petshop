import { PetPayload } from "../model/PetModel";
import { BASE_URL, REQRES_API_KEY, REQRES_URL } from "../utils/Constants";
import { get, post } from "../utils/Index";
import { routes } from "../utils/Routes";

export const getDogImagesApi = () => {
    return get(`${routes.dogImages}`, "", BASE_URL);
};

export const submitPetApi = (payload: PetPayload) => {
    return post(
        routes.submitPet,
        { body: payload, apiKey: REQRES_API_KEY },
        REQRES_URL,
    );
};
