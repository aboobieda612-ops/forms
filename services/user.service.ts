import api from "@/lib/axios";
import { User, UserResponse } from "@/types/user.types";

export async function getUser(id: string): Promise<User> {
  const { data } = await api.get<UserResponse>(`/users/${id}`);
  console.log(data.data);
  
  if (!data.success || !data.data) {
    throw new Error(data.message || "Failed to fetch user");
  }

  return data.data;
}
