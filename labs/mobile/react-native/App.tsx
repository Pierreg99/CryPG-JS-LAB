import React,{useState} from 'react';
import {SafeAreaView,Text,Pressable,StyleSheet} from 'react-native';
export default function App(){const [count,setCount]=useState(0);return <SafeAreaView style={styles.root}><Text style={styles.title}>JS-OM Native Lab</Text><Text style={styles.body}>Local React Native counter</Text><Pressable accessibilityRole="button" onPress={()=>setCount(n=>n+1)} style={styles.button}><Text>Count: {count}</Text></Pressable></SafeAreaView>;}
const styles=StyleSheet.create({root:{flex:1,padding:24,justifyContent:'center',backgroundColor:'#10141c'},title:{color:'#f7df1e',fontSize:28,fontWeight:'bold'},body:{color:'#fff',marginVertical:16},button:{backgroundColor:'#f7df1e',padding:16,borderRadius:8}});
