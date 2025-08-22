import { useEffect, useState, useCallback } from "react";
import { Alert } from "react-native";
import { getUserMe } from "../services/userService";

export function useUserMe() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getUserMe();
      setUser(data);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os dados do usuário.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return { user, loading, refetch: fetchUser };
}