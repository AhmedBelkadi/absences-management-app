import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Button, Text, TouchableOpacity, Image, Modal,Alert } from 'react-native';
import { Dimensions } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { Ionicons } from '@expo/vector-icons';
import instance from '../../axiosConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';


const ScanQrCodeScreen = ({ navigation }) => {
  // const { user } = route.params;
  const [user, setUser] = useState({});
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    // fetchUser()
    (async () => {
      try {
        const userDataJson = await AsyncStorage.getItem('userData');
        if (userDataJson !== null) {
          const user = JSON.parse(userDataJson);
          setUser(user);
          // await Promise.all([fetchTodayClasses(user.id), fetchLastThreeAbsences(user.id)]);
          // setIsLoading(false); // Set loading to false once all data is fetched
        } else {
          console.log('userData is null');
        }
      } catch (error) {
        console.error('Error fetching user and data:', error.message);
        Alert.alert('Error', 'Failed to fetch data. Please try again.');
        // setIsLoading(false); // Set loading to false in case of an error
      }
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  // const fetchUser = async () => {
    
  // };

  const handleBarCodeScanned = async ({ type, data }) => {
    setScanned(true);
    console.log(user.id);
    const seance = JSON.parse(data)
    try {
      const response = await instance.post('/recordQRCodeScan', JSON.stringify({
        session_id: seance.id ,
        student_id: user.id,
      }));
      console.log(response);
      console.log('QR code scan recorded successfully');
    } catch (error) {
      console.error('Failed to record QR code scan',error);
    }
    setShowSuccessModal(true);
  };

  const handleCloseScanner = () => {
    navigation.goBack(); // Close the scanner screen
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    setScanned(false); // Reset scanned state to allow scanning again
    handleCloseScanner()
  };

  if (hasPermission === null) {
    return <Text>Requesting camera permission</Text>;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }
  
  return (
    <View style={styles.container}>
      <BarCodeScanner
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.closeButton} onPress={handleCloseScanner}>
          <Ionicons name="close" size={40} color="white" />
        </TouchableOpacity>
        <View style={styles.branding}>
          <Image style={styles.logo} source={require('../../assets/user.png')} />
          <Text style={styles.brandText}>Scan QR Code</Text>
        </View>
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={showSuccessModal}
        onRequestClose={handleModalClose}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>QR Code scanned successfully!</Text>
            <Button title="Close" onPress={handleModalClose} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    padding: 5,
  },
  branding: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  brandText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
  },
  modalContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalText: {
    fontSize: 18,
    marginBottom: 10,
  },
});

export default ScanQrCodeScreen;


    // const handleQRCodeScan = async () => {
    //   try {
    //     // Make an HTTP POST request to record the QR code scan
    //     await instance.post('/recordQRCodeScan', {
    //       session_id: 'YOUR_SESSION_ID_HERE', // Replace with actual session ID
    //       student_id: user.id, // Assuming the user ID is the student ID
    //     });
    //     // Handle success (e.g., show a success message)
    //     Alert.alert('Success', 'QR code scan recorded successfully');
    //   } catch (error) {
    //     console.error('Error recording QR code scan:', error.message);
    //     // Handle error (e.g., show an error message)
    //     Alert.alert('Error', 'Failed to record QR code scan. Please try again.');
    //   }
    // };

// export default ScanQrCodeScreen