import { Text, View } from "react-native"

const hello = ()=>{
 return (
<View style = {{
  backgroundColor : "red",
  flex : 1 ,
  justifyContent: "center",
  alignContent : "center"
}}>
  <Text>
    Hello react native
  </Text>
</View> 
)


}

export default hello