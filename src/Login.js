// import { View, Text, StyleSheet,TextInput,TouchableOpacity } from 'react-native'
// import React, { useState } from 'react';

// import { moderateScale, verticalScale } from 'react-native-size-matters'

// const Login = () => {
//       const [username, setUsername] = useState('');
//         const [password, setPassword] = useState('');
//           const handleLogin = () => {
//     if (username && password) {
//       console.log('Username:', username);
//       console.log('Password:', password);
//       Alert.alert('Login Successful', `Welcome, ${username}!`);
//     } else {
//       Alert.alert('Error', 'Please enter username and password');
//     }
//   };

//   return (
//     <View style={styles.mainContainer}>
//       <Text style={styles.Text}>Login</Text>
      
//       <TextInput
//         style={styles.input}
//         placeholder="username"
//         placeholderTextColor="#999"
//         value={username}
//         onChangeText={(text) => setUsername(text)}
//       />
//         <TextInput
//         style={styles.input2}
//         placeholder=" password"
//         placeholderTextColor="#999"
//         secureTextEntry={true}
//         value={password}
//         onChangeText={(text) => setPassword(text)}
//       />
//        {/* Login Button */}
//       <TouchableOpacity style={styles.button} onPress={handleLogin}>
//         <Text style={styles.buttonText}>LOGIN</Text>
//       </TouchableOpacity>
//     </View>
//   )
// }
// const styles=StyleSheet.create({
// mainContainer:{
//     width:'100%',
//     height:'100%',
//     backgroundColor:'#FFFFFF',
//     alignItems:'center',
// },
// Text:{
//     fontSize:40,
//     color:'#252EFF',
//    fontWeight:'bold',
//    marginTop:verticalScale(38),
// },
//   input: {
//     width: moderateScale(352),
//     height: 50,
//     borderColor: '#252EFF',
//     borderWidth: 2,
//     borderRadius: 10,
//     paddingHorizontal: 15,
//     fontSize: 16,
//     color: '#000000',
//     fontFamily: 'Montserrat-Regular',
//     marginTop:verticalScale(53),
//     borderRadius:20,
//   },
//   input2: {
//     width: moderateScale(352),
//     height: 50,
//     borderColor: '#252EFF',
//     borderWidth: 2,
//     borderRadius: 10,
//     paddingHorizontal: 15,
//     fontSize: 16,
//     color: '#000000',
//     fontFamily: 'Montserrat-Regular',
//     marginTop:verticalScale(53),
//     borderRadius:20,
//     marginTop:20,
//   },
//     button: {
//     width: moderateScale(153),
//     height: 50,
//     backgroundColor: '#252EFF',
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop:verticalScale(56),
//   },
//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontFamily: 'Montserrat-Bold',
//   },
// })
// export default Login