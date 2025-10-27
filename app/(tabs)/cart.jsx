import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Cart() {
  return (
    <View style={styles.container}>
       <View style={styles.header}>
        <Ionicons name="arrow-back-outline" size={24} color="white" />
        <Text style={styles.text}>My Cart</Text>
     </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#362a34ff',
   
  },
  text: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  text:{
        color:"white",
        fontSize:20,

    },
    header:{
        flexDirection:"row",
        gap:100,
        padding:25
    }
});
