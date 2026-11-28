import api from "../lib/axios";
import { UserContractResponse, UserReactivationResponse, UsersContractResponse } from "../types/user.types";

export const userService = {
    getAll: async (): Promise<UsersContractResponse> => {
        const { data } = await api.get<UsersContractResponse>('/contract-users');
        return data;
    },
    getUser: async (id: string): Promise<UserContractResponse> => {
        const { data } = await api.get<UserContractResponse>(`/contract-users/${id}`);
        return data;
    },
    getUserReactivation: async (id: string): Promise<UserReactivationResponse> => {
        const { data } = await api.get<UserReactivationResponse>(`/reactivation-users/${id}`);
        return data;
    },
}