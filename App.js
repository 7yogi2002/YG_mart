import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View,Button,TextInput,ScrollView,FlatList  } from 'react-native';
import GoalItem from './GoalItem';
import GoalInput from './GoalInput';


export default function App() {

  const [goals,setGoals] = useState([])
  const [ismodelVisible,setIsModalVisible] = useState(false)

  function addGoalHandler(goalText){
       setGoals((currentGoals)=>[...currentGoals,goalText])
  }

  function deleteItem(index){
    
     const newGoals = goals.filter((el,i) => i!=index)
     setGoals(newGoals);
  }

  function startAddGoalHandler(){
    setIsModalVisible(true);
  }

   function closeGoalHandler(){
    setIsModalVisible(false);
  }
  return (
       <View style={style.appContainer}>
        <Button title='Add New Goal ' color="#004d40" onPress={startAddGoalHandler} />
        <GoalInput onclose={closeGoalHandler} visible={ismodelVisible} onAddGoal={addGoalHandler}/>
          <View style={style.goalContainer}>

             <FlatList
                data={goals}
                 renderItem={(itemData)=>{
                 return <GoalItem text={itemData.item} onDelete={()=>deleteItem(itemData.index)}/>
                 }}          
            />  
          </View>        
       </View>
      )}

const style = StyleSheet.create({
  appContainer:{
     paddingTop:50,
     paddingHorizontal:16,
     flex:1,
      backgroundColor:"#A8D359", 
  },

  goalContainer:{
   flex:1,
  },
})
