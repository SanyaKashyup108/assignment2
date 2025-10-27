import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';

const Card = ({ children, brand, price, features }) => {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.topSection}>
        
        <View style={styles.imageWrapper}>{children}</View>
        <View style={{gap:20}}>
         <Text style={styles.brandText}>{brand}</Text>
         <Text style={styles.featuresText}>{features}</Text>
        </View>
      </View>
         <TouchableOpacity>Add</TouchableOpacity>
      <View style={styles.bottomSection}>
        <Text style={styles.priceText}>{price}</Text>
        <Ionicons name="heart" size={24} color="#f15959ff" />
      </View>
    </View>
  );
};

export default Card;

const styles = StyleSheet.create({
  cardContainer: {
    padding: 16,
    width: '46%',
    borderWidth: 1,
    borderColor: '#d8d8d8',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 15,
    margin: 8,
    elevation: 3, 
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  topSection: {
    alignItems: 'center',
    marginBottom: 10,
  },
  imageWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 8,
  },
  featuresText: {
    fontSize: 12,
    color: '#555',
    textAlign: 'center',
    marginBottom: 4,
  },
  brandText: {
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  bottomSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 4,
  },
  priceText: {
    fontWeight: '700',
    fontSize: 14,
  },
});
