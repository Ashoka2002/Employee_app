import { Alert } from "react-native";
import { getToken } from "../utils/storage";
import { API_URL } from "./config";

export const getEmployees = async () => {
  const token = await getToken();
  const res = await fetch(`${API_URL}/employee/list`, {
    headers: { Authorization: token ?? "" }
  });

  if (!res.ok) {
          Alert.alert("Error", "Failed to load employees!");
          return;
        }
        
  return res.json();
};

export const addEmployee = async (data: any) => {
  const token = await getToken();
  const res = await fetch(`${API_URL}/employee/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token ?? ""
    },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deleteEmployee = async (id: string) => {
  const token = await getToken();
  const res = await fetch(`${API_URL}/employee/delete/${id}`, {
    method: "DELETE",
    headers: { Authorization: token ?? "" }
  });

     if (!res.ok) {
        Alert.alert( "Delete failed!");
        return;
      }
  return res.json();
};
