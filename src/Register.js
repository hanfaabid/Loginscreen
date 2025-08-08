// import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Alert } from 'react-native';
// import React, { useState } from 'react';
// import { moderateScale, verticalScale, scale } from 'react-native-size-matters';
// import { db } from '../src/firebaseConfig';


// import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// const Register = () => {
//   const [fullName, setFullName] = useState('');
//   const [email, setEmail] = useState('');
//   const [phone, setPhone] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
// const handleRegister = async () => {
//   if (!fullName || !email || !phone || !password || !confirmPassword) {
//     Alert.alert('Error', 'Please fill all fields');
//     return;
//   }

//   if (password !== confirmPassword) {
//     Alert.alert('Error', 'Passwords do not match');
//     return;
//   }

//   try {

//     await addDoc(collection(db, 'users'), {
//       fullName,
//       email,
//       phone,
//       password, // NOTE: Hash the password in real apps!
//       createdAt: serverTimestamp(),
//     });

//     Alert.alert('Success', 'Registration Successful!');

//     setFullName('');
//     setEmail('');
//     setPhone('');
//     setPassword('');
//     setConfirmPassword('');
//   } catch (error) {
//     console.error(error);
//     Alert.alert('Error', 'Something went wrong');
//   }
// };


//   return (
//     <ScrollView contentContainerStyle={styles.Maincontainer}>
//       <Text style={styles.HeadingText}>Register</Text>

//       <TextInput
//         placeholder="Full Name"
//         style={styles.input}
//         value={fullName}
//         onChangeText={setFullName}
//       />
//       <TextInput
//         placeholder="Email"
//         keyboardType="email-address"
//         style={styles.input2}
//         value={email}
//         onChangeText={setEmail}
//       />
//       <TextInput
//         placeholder="Phone Number"
//         keyboardType="phone-pad"
//         style={styles.input3}
//         value={phone}
//         onChangeText={setPhone}
//       />
//       <TextInput
//         placeholder="Password"
//         secureTextEntry
//         style={styles.input5}
//         value={password}
//         onChangeText={setPassword}
//       />
//       <TextInput
//         placeholder="Confirm Password"
//         secureTextEntry
//         style={styles.input4}
//         value={confirmPassword}
//         onChangeText={setConfirmPassword}
//       />

//       <TouchableOpacity style={styles.button} onPress={handleRegister}>
//         <Text style={styles.buttonText}>Register</Text>
//       </TouchableOpacity>

//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   Maincontainer: {
//     width: '100%',
//     padding: moderateScale(20),
//     backgroundColor: '#FFFFFF',
//     alignItems: 'center',
//   },
//   HeadingText: {
//     fontSize: scale(44),
//     fontWeight: 'bold',
//     fontFamily: 'Inter',
//     color: '#252EFF',
//     marginTop: verticalScale(36),
//     marginBottom: verticalScale(20),
//   },
//   input: {
//     width: moderateScale(352),
//     height: verticalScale(38),
//     borderWidth: 2,
//     marginTop: verticalScale(69),
//     borderColor: '#252EFF',
//     borderRadius: moderateScale(10),
//     paddingHorizontal: moderateScale(10),
//     fontSize: scale(16),
//     fontFamily: 'Inter',
//   },
//   input2: {
//     width: moderateScale(352),
//     height: verticalScale(38),
//     borderWidth: 2,
//     marginTop: verticalScale(19),
//     borderColor: '#252EFF',
//     borderRadius: moderateScale(10),
//     paddingHorizontal: moderateScale(10),
//     fontSize: scale(16),
//     fontFamily: 'Inter',
//   },
//   input3: {
//     width: moderateScale(352),
//     height: verticalScale(38),
//     borderWidth: 2,
//     marginTop: verticalScale(19),
//     borderColor: '#252EFF',
//     borderRadius: moderateScale(10),
//     paddingHorizontal: moderateScale(10),
//     fontSize: scale(16),
//     fontFamily: 'Inter',
//   },
//   input4: {
//     width: moderateScale(352),
//     height: verticalScale(38),
//     borderWidth: 2,
//     marginTop: verticalScale(19),
//     borderColor: '#252EFF',
//     borderRadius: moderateScale(10),
//     paddingHorizontal: moderateScale(10),
//     fontSize: scale(16),
//     fontFamily: 'Inter',
//   },
//   input5: {
//     width: moderateScale(352),
//     height: verticalScale(38),
//     borderWidth: 2,
//     marginTop: verticalScale(19),
//     borderColor: '#252EFF',
//     borderRadius: moderateScale(10),
//     paddingHorizontal: moderateScale(10),
//     fontSize: scale(16),
//     fontFamily: 'Inter',
//   },
//   button: {
//     width: moderateScale(352),
//     height: verticalScale(45),
//     backgroundColor: '#252EFF',
//     borderRadius: moderateScale(10),
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: verticalScale(30),
//   },
//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: scale(18),
//     fontWeight: 'bold',
//     fontFamily: 'Inter',
//   },
// });

// export default Register;
