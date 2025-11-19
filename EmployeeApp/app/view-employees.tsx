import { deleteEmployee, getEmployees } from '@/api/employeeApi';
import { getToken } from '@/utils/storage';
import { router, useFocusEffect } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

interface Employee {
  _id: string;
  name: string;
  email: string;
  position: string;
  salary: number | string;
}

export default function ViewEmployeesScreen() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadEmployees();
  }, []);

  // Reload list when screen comes back in focus
  useFocusEffect(
    React.useCallback(() => {
      loadEmployees();
    }, [])
  );


 const loadEmployees = async () => {
    try {
      const token = await getToken();

      if (!token) {
        Alert.alert("Error", "Token missing! Please login again.");
        router.replace("/");
        return;
      }
      
      const data = await getEmployees();
      setEmployees(data || []);
    } catch (error) {
      Alert.alert("Error", "Unable to fetch employees!");
    }
  };


  const onRefresh = () => {
    setRefreshing(true);
    loadEmployees().finally(() => setRefreshing(false));
  };



const handleDelete = (id: string) => {
    Alert.alert("Delete Employee", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteEmployeeScreen(id),
      },
    ]);
  };

  const deleteEmployeeScreen = async (id: string) => {
    try {
      const data = await deleteEmployee(id);
      setEmployees((prev) => prev.filter((emp) => emp._id !== id));
    } catch (error) {
      Alert.alert("Error", "Delete request failed!");
    }
  };


 const renderEmployee = ({ item }: { item: Employee }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.detail}>Email: {item.email}</Text>
        <Text style={styles.detail}>Position: {item.position}</Text>
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDelete(item._id)}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

   return (
    <View style={styles.container}>
      <Text style={styles.heading}>Employees</Text>

      {employees.length === 0 ? (
        <Text style={styles.noData}>No employees found! try to add one.</Text>
      ) : (
        <FlatList
          data={employees}
          renderItem={renderEmployee}
          keyExtractor={(item) => item._id}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.replace('/dashboard')}
      >
        <Text style={styles.backText}>Back to Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  noData: {
    textAlign: "center",
    marginTop: 80,
    fontSize: 16,
    color: "#666",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 3,
  },
  detail: {
    fontSize: 14,
    color: "#666",
  },
  deleteButton: {
    backgroundColor: "#FF3B30",
    justifyContent: "center",
    paddingHorizontal: 12,
    borderRadius: 6,
    marginLeft: 10,
  },
  deleteText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  backButton: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 15,
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});