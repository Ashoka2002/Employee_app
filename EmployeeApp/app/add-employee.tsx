import { addEmployee } from '@/api/employeeApi';
import { getToken } from '@/utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';


export default function AddEmployeeScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [position, setPosition] = useState('');
  const [salary, setSalary] = useState("");
    const [loading, setLoading] = useState(false);

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };


  const handleSave = async () => {
    if (!name || !email || !position || !salary) {
      return Alert.alert("Error", "fill all fields!");
    }

    if (!validateEmail(email)) {
      return Alert.alert("Error", "enter correct formated email!");
    }

  if (isNaN(Number(salary))) {
      return Alert.alert("Error", "Salary number me daalo!");
    }

    try {
      setLoading(true);

      const data = await addEmployee(
        { name, email, position, salary }
      );

      setLoading(false);

      if (!data.success) {
        return Alert.alert("Error", data?.message || "Server error");
      }

      Alert.alert("Success", "Employee saved!");
      router.replace('/dashboard');

    } catch (err) {
      setLoading(false);
      Alert.alert("Error", "unable to connect to server!");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Add Employee</Text>

      <TextInput
        placeholder="Employee Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Position (e.g., Developer)"
        value={position}
        onChangeText={setPosition}
        style={styles.input}
      />
      <TextInput
        placeholder="Salary (e.g., 50000)"
        value={salary}
        onChangeText={setSalary}
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={handleSave} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Save Employee</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.backButton]}
        onPress={() => router.replace('/dashboard')}
      >
        <Text style={styles.buttonText}>Back to Dashboard</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#f5f5f5"
  },
  title: { 
    fontSize: 28, 
    textAlign: 'center', 
    marginBottom: 25,
    fontWeight: "bold",
    color: "#333"
  },
  input: { 
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 15,
    marginBottom: 15,
    borderRadius: 6,
    backgroundColor: "#fff",
    fontSize: 16
  },
  button: {
    backgroundColor: "#34C759",
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 15
  },
  backButton: {
    backgroundColor: "#007AFF"
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold"
  }
});