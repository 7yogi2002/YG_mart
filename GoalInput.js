import { View, TextInput, Button, StyleSheet, Modal, Image } from "react-native"
import { useState } from "react"

function GoalInput(props){

   const [goalText,setGoalText] = useState("")

     function goalInputHandler(text){
     setGoalText(text)
      }

     function addGoalHandler(){
     props.onAddGoal(goalText)
    setGoalText("")
      props.onclose()
     }


  return(
     <Modal visible={props.visible} animationType="slide">

     <View style={styles.modalContainer}>

     <View style={styles.InputContainer}>

   <Image style={styles.image} source={require('./assets/images/goal.png')}/>


  <TextInput
   placeholder="Type your goal"
   style={styles.textInput}
  onChangeText={goalInputHandler}
    value={goalText}
    />


   <View style={styles.buttonContainer}>

     <View style={styles.cancelbuttonStyle}>
      <Button title="Cancel" onPress={props.onclose} color='#f31282'/>
     </View>

     <View>
       <Button title="Add goal" onPress={addGoalHandler}/>
    </View>

    </View>


</View>

</View>

</Modal>
)

}


const styles = StyleSheet.create({

modalContainer:{
 flex:1,
 
},


InputContainer:{
  flex:1,
 width:"100%",
 backgroundColor:"#A8D359",
 padding:20,
 alignItems:"center",
},


image:{
 width:'100%',
 height:380,
 marginBottom:20,
},


textInput:{
 width:"90%",
 borderWidth:1,
 borderColor:"white",
 padding:10,
 backgroundColor:"white",
 borderRadius:10,
},


buttonContainer:{
 flexDirection:"row",
 marginTop:20,
 gap:20,
},

cancelbuttonStyle:{
  borderRadius:40,
}
})


export default GoalInput