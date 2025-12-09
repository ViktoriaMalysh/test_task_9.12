import { IUser } from "@/units/interfaces";
import { useQuery } from "@tanstack/react-query";

export const fetchUsers = async (): Promise<IUser[]> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`);
  if (!res.ok) throw new Error("Failed to fetch users list");
  return res.json();
};

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });
};
