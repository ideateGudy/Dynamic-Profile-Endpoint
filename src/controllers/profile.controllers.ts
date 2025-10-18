import type {  Request, Response } from 'express';
import axios from 'axios';

import { customApiError } from '../utils/apiError.ts';
import type { ProfileResponse, UserInfo } from '../types/profile.ts';

const CATFACT_BASE_URL: string = process.env.CATFACT_BASE_URL as string;

export const getProfileController = async (req: Request, res: Response): Promise<void> => {
    const user: UserInfo = {
      email: 'azonubigoodnews@gmail.com',
      name: 'Goodnews Azonubi',
      stack: "Nodejs/Express/Typescript"
    };

    const timestamp: string = new Date().toISOString();
    const response = await axios.get(`${CATFACT_BASE_URL}/fact`);

    if(!response){
        throw new customApiError('No cat fact found', 404);
    }

    const fact: string = response.data.fact;

    const profile: ProfileResponse = {
        status: "success",
        user,
        timestamp,
        fact,
    };

    res.status(200).json(profile);
};
