import React, { useState, useEffect } from 'react';
import { SafeAreaView, Text, TouchableOpacity, FlatList, View, StyleSheet, Modal, Pressable, Platform, Dimensions } from 'react-native';
import { db } from './src/firebaseConfig';

import { collection, addDoc, query, orderBy, limit, onSnapshot, getDocs, deleteDoc, doc } from 'firebase/firestore';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';


const getResponsiveElevation = () => {
  const { width } = Dimensions.get('window');  // ✅ correct way
  if (width < 360) return 2;
  if (width < 768) return 4;
  return 6;
};

const buttons = [
  ['C', '()', '%', '/'],
  ['7', '8', '9', '*'],
  ['4', '5', '6', '+'],
  ['1', '2', '3', '-'],
  ['+/-', '0', '.', '='],
];

const App = () => {
  const [display, setDisplay] = useState('');
  const [history, setHistory] = useState([]);
  const [result, setResult] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const handlePress = (value) => {
    if (value === 'C') {
      setDisplay('');
      setResult('');
    } else if (value === '=') {
      calculateResult();
    } else if (value === '+/-') {
      if (display) {
        if (display.startsWith('-')) {
          setDisplay(display.slice(1));
        } else {
          setDisplay('-' + display);
        }
      }
    } else {
      setDisplay(display + value);
    }
  };

  const handleBackspace = () => {
    if (display.length > 0) {
      setDisplay(display.slice(0, -1));
    }
  };

  const calculateResult = () => {
    try {
      const sanitized = display.replace(/[^-()\d/*+.%]/g, '');
      const calcResult = eval(sanitized);

      if (calcResult !== undefined) {
        saveToFirestore(display, calcResult);
        setResult(calcResult.toString());
      }
    } catch (error) {
      alert('Invalid Expression');
    }
  };


// Save to Firestore
const saveToFirestore = async (expression, result) => {
  try {
    await addDoc(collection(db, 'calculations'), {
      expression,
      result,
      timestamp: new Date(),
    });
  } catch (error) {
    console.error('Error adding document: ', error);
  }
};

// Fetch History Realtime
useEffect(() => {
  const q = query(collection(db, 'calculations'), orderBy('timestamp', 'desc'), limit(10));
  const unsubscribe = onSnapshot(q, (querySnapshot) => {
    const historyData = [];
    querySnapshot.forEach((docSnap) => {
      historyData.push({ ...docSnap.data(), key: docSnap.id });
    });
    setHistory(historyData);
  });

  return () => unsubscribe();
}, []);

// Clear History
const clearHistory = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'calculations'));
    querySnapshot.forEach(async (docSnap) => {
      await deleteDoc(doc(db, 'calculations', docSnap.id));
    });
    setHistory([]);
    setModalVisible(false);
    console.log('History cleared successfully');
  } catch (error) {
    console.error('Error clearing history: ', error);
  }
};


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.expressionText}>{display || '0'}</Text>
        <Text style={styles.resultText}>{result || ''}</Text>
      </View>

      <View style={styles.buttonContainer}>
        {/* Clock + Backspace button row */}
        <View style={styles.buttonRow}>
          <Pressable onPress={() => setModalVisible(true)}>
            <EvilIcons name="clock" size={40} color="#333" />
          </Pressable>

          <Pressable onPress={handleBackspace}>
            <Ionicons name="backspace-outline" size={35} color="#333" />
          </Pressable>
        </View>

        {/* Calculator Buttons */}
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.buttonRow}>
            {row.map((button) => (
              <TouchableOpacity
                key={button}
                style={styles.button}
                onPress={() => handlePress(button)}
              >
                <Text style={styles.buttonText}>{button}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>

      {/* History Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <EvilIcons name="clock" size={30} color="#333" style={{ marginRight: 7 }} />
                <Text style={styles.modalTitle}>Recent</Text>
              </View>

              <Pressable onPress={clearHistory}>
                <Text style={styles.clearAllText}>Clear All</Text>
              </Pressable>
            </View>

            <FlatList
              data={history}
              renderItem={({ item }) => (
                <Text style={styles.modalHistoryItem}>
                  {item.expression} = {item.result}
                </Text>
              )}
              keyExtractor={(item) => item.key}
            />
             
          </View>
        </View>
      </Modal>
    </SafeAreaView>
    
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1,
     backgroundColor: '#FFFFFF'
     },
  buttonContainer: {
     padding: 10, 
     flex: 1,
     justifyContent: 'flex-end'
     },
  buttonRow: {
     flexDirection: 'row',
      marginBottom: 10,
     

   },
  button: { 
  flex: 1,
  margin: 5,
  height: 70,
  backgroundColor: '#FFFFFF', // fixed color format
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 15, // Rounded corners
// Fake shadow borders for Left, Right, Bottom shadow feel (Android trick)
  borderBottomWidth: 2,
  borderRightWidth: 2,
  borderLeftWidth: 2,
  borderColor: 'rgba(0,0,0,0.15)',
  },
  buttonText: {
     fontSize: 24,
      color: '#000000'
     },
  displayContainer: {
     height: 100,
      justifyContent: 'center',
       alignItems: 'flex-end',
        padding: 20,
         backgroundColor: '#FFFFFF', 
         },
  expressionText: {
     fontSize: 24,
      color: '#000000',
      alignSelf: 'flex-end' ,
    },
  resultText: {
     fontSize: 36,
      color: '#00B1D8',
       alignSelf: 'flex-end'
       },

  modalBackground: {
     flex: 1,
      justifyContent: 'center',
       alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  modalContainer: {
     width: '50%',
      backgroundColor: '#fff',
       borderRadius: 10,
        padding: 20, 
        alignItems: 'center'
       },

  modalHeader: {
     width: '100%',
      flexDirection: 'row',
       justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 10 
      },
  modalTitle: {
     fontSize: 15,
      fontWeight: 'bold',
    
   },
  clearAllText: { 
    fontSize: 14,
     color: '#aaa', 
     fontWeight: 'bold'
     },

  modalHistoryItem: {
     fontSize: 16, 
     paddingVertical: 5
     },
});

export default App;
