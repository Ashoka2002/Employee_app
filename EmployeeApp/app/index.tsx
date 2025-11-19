import { loginApi } from '@/api/authApi';
import { setToken } from '@/utils/storage';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

 const handleLogin = async () => {
    if (!email || !password) {
      return Alert.alert("Error", "Enter email or password");
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
   return Alert.alert("Error", "Enter valid email");
}


    try {
      const data = await loginApi(email, password);

      if (data.token) {
        await setToken(data.token);
        router.replace('/dashboard');
      } else {
        Alert.alert("Error", data.message || "Login failed");
      }

    } catch (error) {
      Alert.alert("Error", "Server se connect nahi ho paye");
      console.log(error);
    }
  };
  
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />
      
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      
      <View style={{ marginTop: 15 }} />
      
      <TouchableOpacity
        style={[styles.button, styles.signupButton]}
        onPress={() => router.push('/signup')}
      >
        <Text style={styles.buttonText}>Signup</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    padding: 20,
    backgroundColor: '#f5f5f5' 
  },
  title: { 
    fontSize: 24, 
    textAlign: 'center', 
    marginBottom: 20,
    color: '#333' 
  },
  input: { 
    borderWidth: 1, 
    padding: 15, 
    marginBottom: 15,  
    borderRadius: 5,  
    borderColor: '#ddd',
    backgroundColor: '#fff'
  },
  button: { 
    backgroundColor: '#007AFF',  
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 10  
  },
  signupButton: { 
    backgroundColor: '#34C759',  
    marginBottom: 0
  },
  buttonText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
});