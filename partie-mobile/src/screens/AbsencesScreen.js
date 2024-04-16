import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet, ScrollView, RefreshControl, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as DocumentPicker from "expo-document-picker";
import instance from '../../axiosConfig';
import { MaterialIcons } from '@expo/vector-icons';
import { Dimensions } from 'react-native';

const AbsencesScreen = () => {
  const [absences, setAbsences] = useState([]);
  const [user, setUser] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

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
        setIsLoading(false); // Set loading to false once all data is fetched
      } else {
        console.log('userData is null');
      }
    } catch (error) {
      console.error('Error fetching user and data:', error.message);
      Alert.alert('Error', 'Failed to fetch data. Please try again.');
      setIsLoading(false); // Set loading to false in case of an error
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchData(user.id);
    setRefreshing(false);
  };

  const fetchData = async (userId) => {
    try {
      const response = await instance.get(`/etudiant/${userId}/absences`);
      setAbsences(response.data.data);
    } catch (error) {
      console.error('Error fetching absences:', error.message);
      Alert.alert('Error', 'Failed to fetch absences. Please try again.');
    }
  };

  const renderAbsenceItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.columnHeader}>Date: {item.date}</Text>
      <Text style={styles.columnHeader}>Periode: {item.seance.periode.periode}</Text>
      <Text style={styles.columnHeader}>Element: {item.seance.element.name}</Text>
      <TouchableOpacity onPress={() => selectFile(item.id)} style={styles.uploadButton}>
        <View style={styles.uploadContainer}>
          <MaterialIcons name="cloud-upload" size={24} color="white" />
          <Text style={styles.uploadText}>Upload Justification</Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  const selectFile = async (absenceId) => {
    try {
      const res = await DocumentPicker.getDocumentAsync();
      const formData = new FormData();
      const assets = res.assets;
      if (!assets) return;
      const file = assets[0];
      formData.append("path", { uri: file.uri, name: file.name, type: file.mimeType });
      formData.append("id_absence", absenceId);
      uploadJustification(formData);
    } catch (error) {
      console.error('Error selecting file:', error);
      Alert.alert('Error', 'Failed to select file. Please try again.');
    }
  };

  const uploadJustification = async (formData) => {
    try {
      await instance.post('/justifications', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      Alert.alert('Success', 'Justification uploaded successfully.');
    } catch (error) {
      console.error('Error uploading justification:', error.message);
      Alert.alert('Error', 'Failed to upload justification. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#042552" />
      </View>
    );
  }

  return (
    <ScrollView
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {absences.length > 0 ? (
        <FlatList
          data={absences}
          renderItem={renderAbsenceItem}
          keyExtractor={(item) => item.id.toString()}
        />
      ) : (
        <View style={styles.noDataContainer}>
          <Text>No absences found.</Text>
        </View>
      )}
    </ScrollView>
  );
};

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(4, 37, 82, 0.2)',
    padding: 20,
    marginBottom: 10,
    elevation: 3,
    borderRadius: 20,
    borderWidth: 1,
    width: windowWidth * 0.9,
    marginLeft: windowWidth * 0.05,
    marginTop: windowHeight * 0.01,
    
    
  },
  columnHeader: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
    color:"#042552",
  },
  uploadButton: {
    backgroundColor: '#042552',
    borderRadius: 12,
    alignSelf: 'center',
    marginTop: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  uploadContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadText: {
    color: 'white',
    marginLeft: 10,
    fontWeight: 'bold',
    fontSize: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});

export default AbsencesScreen;
