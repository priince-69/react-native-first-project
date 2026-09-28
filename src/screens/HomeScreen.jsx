import { useState } from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import AllItem from './AllItem';
import CreateItem from './CreateItem';
 

const HomeScreen = () => {
 const [view, setView] = useState(0)
 const [data, setData] = useState([
    {id:1, name : "Wheat", stock : 5, unit : "kg"},
    {id:2, name : "Rice", stock : 15, unit : "kg"},
    {id:3, name : "Basmati Rice", stock : 25, unit : "kg"},
    {id:4, name : "Pulse", stock : 50, unit : "kg"},
    {id:5, name : "Corn", stock : 19, unit : "kg"},
])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.buttonContainer}>

        <Pressable style = {[styles.button, view === 0 ? {backgroundColor: '#72C37AFF'} : null]} onPress={() => setView(0)}>
          <Text style = {[styles.btnText, view === 0 ? {color: 'white'} : null]}>
            All Items
          </Text>
        </Pressable>

        <Pressable style = {[styles.button, view === 1 ? {backgroundColor: '#72C37AFF'} : null]} onPress={() => setView(1)}>
          <Text style = {[styles.btnText, view === 1 ? {color: 'white'} : null]}>
            Low Stock
          </Text>
        </Pressable>

        <Pressable style = {[styles.button, view === 2 ? {backgroundColor: '#72C37AFF'} : null]} onPress={() => setView(2)}>
          <Text style = {[styles.btnText, view === 2 ? {color: 'white'} : null] }>
            Create Item
          </Text>
        </Pressable>


      </View>

      {view === 0 && <AllItem data={data} />}
      {view === 1 && <AllItem data={data.filter(item => item.stock < 20)} />}
      {view === 2 && <CreateItem data={data} setData={setData} />}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container:{
    width:"100%",
    height:"100%",
    padding:"4%",
    backgroundColor:"#ffffff"
  },
  title:{
    fontSize:24,
    fontWeight:"bold",
    color:"#333",
    

  },
  buttonContainer:{
    flexDirection:"row",
    gap:10,
    marginVertical:10,
  },
  button:{
    paddingVertical:3.5,
    paddingHorizontal:10,
    borderRadius:50,
    borderWidth:1,
    borderColor:"#72C37AFF",

  },
  btnText:{
    fontSize:14,
    color:"#333",
    
  }
})