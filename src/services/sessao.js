import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

let tokenEmMemoria = null;

export async function entrar(email) {
  const token = `tok_${email}_${Date.now()}`;
  await AsyncStorage.removeItem('token');

  if (Platform.OS === 'web') {
    tokenEmMemoria = token;
  } else {
    await SecureStore.setItemAsync('token', token);
  }
  return token;
}

export async function obterToken() {
  if (Platform.OS === 'web') {
    return tokenEmMemoria;
  }
  return SecureStore.getItemAsync('token');
}