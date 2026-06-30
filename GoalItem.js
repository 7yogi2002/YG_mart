import { StyleSheet, View, Text,Pressable } from "react-native";


function GoalItem(props){
    return(
        <Pressable onPress={props.onDelete}>
            <View style={style.goalItem}>
               <Text style={style.goalText}>{props.text}</Text>
            </View>
        </Pressable>
        
    )
}


const style = StyleSheet.create({
    goalItem:{
        margin:8,
        padding:8,
        borderRadius:15,
        backgroundColor:'#ffffff'
    },
    goalText:{
        color:'#4a148c',
    },
})

export default GoalItem;