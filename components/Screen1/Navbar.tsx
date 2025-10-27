import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TextInput } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';


const Navbar = () => {
  return (
    <View>
        <View>
      <TextInput
      style={styles.txtInput}
      placeholder='search any phone' />
      <TouchableOpacity style={{position:"absolute",top:"38%",right:"9%"}} >
      <FontAwesome name="search" size={24} color="grey" />
    </TouchableOpacity>
     </View>
     <View style={styles.header}>
        <Ionicons name="arrow-back-outline" size={24} color="white" />
        <Text style={styles.text}>Phones</Text>
     </View>
    
    </View>
  )
}

export default Navbar

const styles = StyleSheet.create({
    searchContainer:{
         position:'relative',
        
    },

    txtInput:{
        borderRadius:14,
        height:55,
        width:"90%",
        margin:"auto",
        padding:20,
        marginTop:10,
        backgroundColor:"white",
        color:"grey"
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
})