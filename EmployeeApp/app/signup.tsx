import { signupApi } from '@/api/authApi';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function SignupScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

const handleSignup = async () => {
  if (!email || !password) {
    return Alert.alert("Error", "Fill all details!");
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
  return Alert.alert("Error", "Enter valid email");
}

  try {
    const data = await signupApi( email, password );

    if (data.message === "Signup successful") {
      Alert.alert("Success", "Signup successful!");
      router.push('/');
    } else {
      Alert.alert("Error", data.message);
    }

  } catch (error) {
    Alert.alert("Error", "unable to connect to server");
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signup</Text>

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

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Signup</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.loginButton]}
        onPress={() => router.push('/')}
      >
        <Text style={styles.buttonText}>Back to Login</Text>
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
    backgroundColor: '#fff',
    borderColor: '#ddd'
  },
  button: { 
    backgroundColor: '#34C759',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 10
  },
  loginButton: {
    backgroundColor: '#007AFF'
  },
  buttonText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold' 
  }
});
