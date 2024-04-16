import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, Alert, TouchableOpacity, ImageBackground, Dimensions, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import instance from '../../axiosConfig';

const windowWidth = Dimensions.get('window').width;

const ClassesScreen = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [classRooms, setClassRooms] = useState([]);
  const [user, setUser] = useState({});

  const [loading, setLoading] = useState(true); 
  const navigation = useNavigation();

  const handleClass = (classRoom) => {
    navigation.navigate('Class', { classRoom });
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const response = await instance.get(`/etudiant/${user.id}/classrooms`);
      setClassRooms(response.data.data);
    } catch (error) {
      console.error('Error fetching classrooms:', error.message);
      Alert.alert('Error', 'Failed to fetch classrooms. Please try again.');
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUserAndData();
  }, []);

  const fetchUserAndData = async () => {
    try {
      const userDataJson = await AsyncStorage.getItem('userData');
      if (userDataJson !== null) {
        const user = JSON.parse(userDataJson);
        setUser(user);
        await Promise.all([fetchData(user.id)]);
        setLoading(false); 
      } else {
        console.log('userData is null');
      }
    } catch (error) {
      console.error('Error fetching user and data:', error.message);
      Alert.alert('Error', 'Failed to fetch data. Please try again.');
      setLoading(false);
    }
  };

  const fetchData = async (userId) => {
    try {
      const response = await instance.get(`/etudiant/${userId}/classrooms`);
      setClassRooms(response.data.data);
    } catch (error) {
      console.error('Error fetching classrooms:', error.message);
      // Alert.alert('Error', 'Failed to fetch classrooms. Please try again.');
    } finally {
      setLoading(false); // Set loading to false when data fetching is completed
    }
  };

 
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#042552" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {classRooms.map((c, index) => (
        <TouchableOpacity key={c.id} onPress={() => handleClass(c)} style={[styles.classContainer, index !== 0 && styles.classContainerMargin]}>
          <ImageBackground source={{ uri: c.image }} style={styles.backgroundImage}>
            <View style={styles.overlay}>
              <Text style={styles.className}>{c.element.name}</Text>
              <Text style={styles.professorName}>{c.element.professeurs[0].name}</Text>
            </View>
          </ImageBackground>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
    padding: 15,
  },
  classContainer: {
    marginBottom: 20,
    borderRadius: 10, 
    overflow: 'hidden', 
  },
  classContainerMargin: {
    marginTop: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundImage: {
    width: '100%',
    height: windowWidth * 0.6,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 20,
  },
  className: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  professorName: {
    fontSize: 18,
    color: '#FFFFFF',
  },
});

export default ClassesScreen;


