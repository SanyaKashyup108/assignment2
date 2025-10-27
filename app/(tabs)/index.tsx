import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image, ScrollView } from 'react-native'
import React from 'react'
import Navbar from '../../components/Screen1/Navbar'
import { SafeAreaView } from 'react-native-safe-area-context'
import { phoneBrands } from '../../assets/Phone/phoneBrand'
import IconCard from '@/components/Screen1/IconCard'
import { phones } from '@/assets/Phone/PhonesDetail'
import Card from '../../components/Screen1/Card'

const Index = () => {
  return (
    <SafeAreaView style={{ backgroundColor: "#362a34ff", flex: 1 }}>
      <Navbar />

    
      <ScrollView nestedScrollEnabled showsVerticalScrollIndicator={false}>
        
    
        <FlatList
          data={phoneBrands}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.itemContainer}>
              <IconCard>
                <Image
                  source={{ uri: item.logo }}
                  style={{ width: 35, height: 35, resizeMode: 'contain' }}
                />
              </IconCard>
              <Text style={styles.brandText}>{item.brand}</Text>
            </TouchableOpacity>
          )}
        />

    
        <FlatList
          data={phones}
          numColumns={2}
          scrollEnabled={false}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Card brand={item.brand} price={item.price} features={item.features}>
              <Image
                source={{ uri: item.image }}
                style={styles.phoneImage}
              />
            </Card>
          )}
          contentContainerStyle={styles.phoneList}
        />
      </ScrollView>
    </SafeAreaView>
  )
}

export default Index

const styles = StyleSheet.create({
  listContainer: {
    paddingHorizontal: 10,
    marginTop: 10,
  },
  itemContainer: {
    alignItems: 'center',
    marginHorizontal: 6,
  },
  brandText: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: '400',
    color: '#fdfdfdff',
  },
  phoneList: {
    paddingHorizontal: 10,
    paddingBottom: 30,
  },
  phoneImage: {
    width: 140,
    height: 140,
    borderRadius: 15,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 10,
  },
})
