import { IUser } from "@/units/interfaces";
import { create } from "zustand";

interface UsersState {
  users: IUser[];
  setUsers: (users: IUser[]) => void;
  clearUsers: () => void;
}

export const useUsersStore = create<UsersState>((set) => ({
  users: [],
  setUsers: (users) => set({ users }),
  clearUsers: () => set({ users: [] }),
}));
