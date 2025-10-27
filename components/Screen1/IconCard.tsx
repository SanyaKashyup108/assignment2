import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const IconCard = ({ children }) => {
  return (
    <View style={styles.IconsContainer}>
      {children}
    </View>
  )
}

export default IconCard

const styles = StyleSheet.create({
  IconsContainer: {
    width: 65,
    height: 65,
    borderRadius: 50,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 8,
     shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5, 
  },
})
