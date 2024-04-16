import React, { useState, useEffect } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions, TextInput, ScrollView } from "react-native";
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const EditScreen = () => {
  const [user, setUser] = useState({}); 
  const navigation = useNavigation();

  const [name, setName] = useState(''); 
  const [email, setEmail] = useState(''); 
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      setImage(result.uri);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const userDataJson = await AsyncStorage.getItem('userData');
      if (userDataJson !== null) {
        const userData = JSON.parse(userDataJson);
        setName(userData.name); 
        setEmail(userData.email); 
      } else {
        console.log('userData is null');
      }
    } catch (error) {
      console.error('Error fetching user data:', error.message);
    }
  };

  const handleBack = () => {
    navigation.goBack(); 
  };

  const handleSave = () => {
    console.log('Updating profile:', { name, email });
    alert('Profile updated successfully.');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Image style={styles.back} source={require('../../assets/back.png')} />
        </TouchableOpacity>
        <Text style={styles.text}>Edit Profile</Text>
      </View>
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.buttonText}>Save</Text>
      </TouchableOpacity>
      <ScrollView>
      <View style={styles.uploadimage}>
  <TouchableOpacity >
    {user.gender === 'male' ? (
      <Image style={styles.upload} source={require('../../assets/man.png')} />
    ) : (
      <Image style={styles.upload} source={require('../../assets/woman.png')} />
    )}
  </TouchableOpacity>
  <TouchableOpacity onPress={pickImage}>
    <Image style={styles.uploadi} source={require('../../assets/image-.png')} />
  </TouchableOpacity>
</View>

        <TouchableOpacity onPress={pickImage}>
          <Text style={styles.uploadtext}>Upload image +</Text>
        </TouchableOpacity>
        {image && <Image source={{ uri: image }} style={{ width: 200, height: 200 }} />}
        <View style={styles.info}>
          <TextInput
            style={styles.TextInput}
            placeholder="Name"
            value={name}
            onChangeText={text => setName(text)}
          />
          <TextInput
            style={styles.TextInput}
            placeholder="Email"
            value={email}
            onChangeText={text => setEmail(text)}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: width * 0.05,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: height * 0.07,
  },
  text: {
    fontWeight: '500',
    fontSize: width * 0.04,
    marginLeft: width * 0.26,
    marginTop: width * 0.07,
  },
  backButton: {
    width: width * 0.05,
    height: width * 0.09,
    marginTop: width * 0.07,
  },
  back: {
    width: '100%',
    height: '100%',
  },
  saveButton: {
    width: 90,
    height: 30,
    backgroundColor: '#D9D9D9',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
    marginTop: -height * 0.11,
    marginLeft: width * 0.69,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  info: {
    width: '100%',
    backgroundColor: '#D9D9D9',
    borderRadius: 40,
    paddingHorizontal: 20,
    marginTop: height * 0.25, 
  },
  TextInput: {
    height: 70,
    marginBottom: 5,
  },
  uploadimage: {
    flexDirection: 'row',
    alignItems: 'center', 
    backgroundColor: '#fff',
    width: 90,
    height: 90,
    borderRadius: 100,
    position: 'absolute',
    bottom: '50%', 
    top:40,
    left:100,
  },
  upload: {
    width: width * 0.22,
    height: width * 0.22,
    marginLeft: width * 0.0,
    marginTop: width * 0.09,

  },
  uploadtext: {
    marginLeft: width * 0.10,
    fontSize: 12,
    fontWeight:'bold',
    top:100,
    left:180
  },
  uploadi:{
    width: width * 0.1,
    height: width * 0.1,
    marginLeft: width * 0.06,
    top:20,
    left:-90
  }
});

export default EditScreen;
