import AsyncStorage from "@react-native-async-storage/async-storage";
import { User } from "./types";

export async function getToken(): Promise<string | null> {
  return (await AsyncStorage.getItem("storepilot_token"));
}

export async function getUser(): Promise<User | null> {
  const raw = (await AsyncStorage.getItem("storepilot_user"));
  return raw ? JSON.parse(raw) : null;
}

export async function saveAuth(token: string, user: User) {
  await AsyncStorage.setItem("storepilot_token", token);
  await AsyncStorage.setItem("storepilot_user", JSON.stringify(user));
}

export async function clearAuth() {
  await AsyncStorage.removeItem("storepilot_token");
  await AsyncStorage.removeItem("storepilot_user");
}
