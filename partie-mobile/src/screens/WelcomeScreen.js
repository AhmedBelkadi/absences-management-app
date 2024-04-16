import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ActivityIndicator, Image } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';


const WelcomeScreen = () => {
  const navigation = useNavigation();

  const handleSignInPress = () => {
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to your Attendance Application!</Text>
      <Text style={styles.p}>We're here to help you stay on top of your attendance, ensuring that you never miss a class. Our app provides an easy and convenient way to track your attendance, view your class schedule, and receive reminders for upcoming classes.</Text>
      <Image style={styles.image} source={require('../../assets/qrimage.png')} />
      <Text style={styles.p}>Don't wait until it's too late! Sign in now to start making the most of your academic journey with Attendance Application.</Text>
      <TouchableOpacity style={styles.button} onPress={handleSignInPress}>
        <Text style={styles.buttonText}>Get started</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 20,
    paddingTop: 100,
    backgroundColor: 'white',
  },
  text: {
    fontWeight: "bold",
    fontSize: 27,
    marginLeft: -12,
    color:"#042552",
  },
  p: {
    fontSize: 12,
    marginTop: 40,
    color:"#042552",

  },
  image: {
    width: '90%',
    height: 270,
    marginTop: 40,
    borderRadius:30
  },
  button: {
    width: '60%',
    height: 40,
    backgroundColor: '#042552',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 13,
    marginTop: 45,
  },
  buttonText: {
    color:"white",
    fontSize: 19,
    fontWeight: 'bold',
  }
});

export default WelcomeScreen;
