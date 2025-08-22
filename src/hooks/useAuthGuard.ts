import { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export function useAuthGuard() {
  useEffect(() => {
    const checkAuth = async () => {
      const token = await AsyncStorage.getItem("@token");
      if (!token) {
        router.replace("/login");
      }
    };
    checkAuth();
  }, []);
}