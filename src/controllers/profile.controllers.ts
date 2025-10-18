import type {  Request, Response } from 'express';
import axios from 'axios';
import { customApiError } from '../utils/apiError.ts';
import type { ProfileResponse, UserInfo } from '../types/profile.ts';

const API_URL: string = process.env.API_URL as string;

// interface User {
//   email: string;
//   name: string;
//   stack: string[];
// }

// type Profile = {
//   user: User;
//   status: string;
//   timestamp: string;
//   fact: string;
// };


export const getProfileController = async (req: Request, res: Response): Promise<void> => {
    const user: UserInfo = {
      email: 'azonubigoodnews@gmail.com',
      name: 'Goodnews Azonubi',
      stack: "Nodejs/Express/Typescript"
    };

    const timestamp: string = new Date().toISOString();
    const response = await axios.get(API_URL);

    if(!response){
        throw new customApiError('Failed to fetch cat fact', 502);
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
