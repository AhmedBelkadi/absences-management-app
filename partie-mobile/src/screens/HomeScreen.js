  import React, { useEffect, useState } from 'react';
  import { StyleSheet, Text, View, Image, ActivityIndicator, Alert } from 'react-native';
  import { Dimensions } from 'react-native';
  import AsyncStorage from '@react-native-async-storage/async-storage';
  import { TouchableOpacity } from 'react-native-gesture-handler';
  import instance from '../../axiosConfig';
  import { useNavigation } from '@react-navigation/native';

  const HomeScreen = () => {
    const [user, setUser] = useState({});
    const [todayClasses, setTodayClasses] = useState([]);
    const [lastThreeAbsences, setLastThreeAbsences] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
      fetchUserAndData();
      getCurrentDate();
    }, []);

    const fetchUserAndData = async () => {
      try {
        const userDataJson = await AsyncStorage.getItem('userData');
        if (userDataJson !== null) {
          const user = JSON.parse(userDataJson);
          setUser(user);
          await Promise.all([fetchTodayClasses(user.id), fetchLastThreeAbsences(user.id)]);
          setIsLoading(false);
        } else {
          console.log('userData is null');
        }
      } catch (error) {
        console.error('Error fetching user and data:', error.message);
        Alert.alert('Error', 'Failed to fetch data. Please try again.');
        setIsLoading(false);
      }
    };

    const getCurrentDate = () => {
      const date = new Date();
      const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
      setCurrentDate(date.toLocaleDateString('en-US', options));
    };

    const fetchTodayClasses = async (userId) => {
      try {
        const response = await instance.get(`/seances/${userId}`);
        setTodayClasses(response.data.data);
      } catch (error) {
        console.error('Error fetching classes of today:', error.message);
        Alert.alert('Error', 'Failed to fetch classes of today. Please try again.');
      }
    };

    const fetchLastThreeAbsences = async (userId) => {
      try {
        const response = await instance.get(`/etudiant/${userId}/absences`);
        setLastThreeAbsences(response.data.data.slice(-3));
        console.log(response.data.data.slice(-3));
      } catch (error) {
        console.error('Error fetching last three absences:', error.message);
        Alert.alert('Error', 'Failed to fetch last three absences. Please try again.');
      }
    };

    const navigation = useNavigation();
    const navigateToScanQrCodeScreen = () => {
      navigation.navigate('ScanQrCodeScreen');
    };

    if (isLoading) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#042552" />
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <Text style={styles.greeting}>Hey {user.name}</Text>
        <Text style={styles.currentDate}>{currentDate}</Text>

        <View style={styles.section}>
        <View style={styles.sectionTitleContainer}>
      <Text style={styles.sectionTitle}>Absences</Text>
    </View>
            <View style={styles.dataContainer}>
            {lastThreeAbsences.length > 0 ? (
              lastThreeAbsences.map(item => (
                <View key={item.id} style={styles.dataRow}>
                  <Text style={styles.dataCell}>{item.date}</Text>
                  <Text style={styles.dataCell}>{item.seance.periode.periode}</Text>
                  <Text style={styles.dataCell}>{item.seance.element.name}</Text>
                  <Text style={styles.dataCell}>{item.etat}</Text>
                </View>
              ))
            ) : (
              <View style={styles.noDataContainer}>
                <Text>No absences.</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.section}>
        <View style={styles.sectionTitleContainer}>
      <Text style={styles.sectionTitle}>Today Classes</Text>
    </View>
            <View style={styles.dataContainer}>
            {todayClasses.length > 0 ? (
              todayClasses.map((item) => (
                <View key={item.id} style={styles.dataRow}>
                  <Text style={styles.dataCell}>{item.element.name}</Text>
                  <Text style={styles.dataCell}>{item.periode.periode}</Text>
                </View>
              ))
            ) : (
              <View style={styles.noDataContainer}>
                <Text style={styles.no}>No classes for today.</Text>
              </View>
            )}
          </View>
        </View>

        <TouchableOpacity onPress={navigateToScanQrCodeScreen}>
          <View style={styles.button}>
            <Text style={styles.buttonText}>Mark your Attendance</Text>
            <Image style={styles.buttonImage} source={require('../../assets/qr-scan.png')} />
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  const { width, height } = Dimensions.get('window');

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      padding: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    section: {
      backgroundColor: 'white',
      width: '100%',
      padding: 0,
      paddingTop:0,
      borderRadius: 23,
      marginBottom: 40,
      alignItems: 'center',
      borderWidth: 1,
      color:"#042552",
      borderColor: '#042552',

    },
    sectionTitleContainer: {
      backgroundColor: 'rgba(4, 37, 82, 0.2)',
      width: '100%',
      borderTopLeftRadius: 23,
      borderTopRightRadius: 23,
      marginBottom: 10,
      paddingVertical: 10,
    },
    sectionTitle: {
      color: '#042552',
      textAlign: 'center',
      fontWeight: 'bold',
      fontSize: 20,
    },
    dataContainer: {
      width: '100%',
      // backgroundColor: 'black',
      paddingRight:10,
      paddingLeft:10,
      color:"#042552",

    },
    dataRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 10,
    
    },
    dataCell: {
      flex: 1,
      textAlign: 'center',
      fontSize: 11,
      color:"#042552",

    },
    // noDataContainer: {
    //   flex: 1,
    //   justifyContent: 'center',
    //   alignItems: 'center',
    // },
    greeting: {
      textAlign: 'center',
      fontWeight: 'bold',
      fontSize: 24,
      marginBottom: 10,
      color:"#042552",

      top:-40,
    },
    currentDate: {
      textAlign: 'center',
      fontSize: 16,
      color:"#042552",

      marginBottom: 10,
      top:-40,
    },
    button: {
      backgroundColor: 'rgba(4, 37, 82, 0.2)',
      width: 125,
      height: 119,
      borderWidth:1,
      borderRadius: 100,
      marginBottom: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonText: {
      color:"#042552",
      textAlign: 'center',
      fontWeight: 'bold',
      marginTop: 15,
    },
    buttonImage: {
      width: 41,
      height: 44,
      marginTop: 10,
      // color:"white",

    },
    no:{
      color:"#042552",
    }
  });

  export default HomeScreen;



// import { StyleSheet, Text, View, Image, ActivityIndicator, Alert } from 'react-native'
// import React, { useEffect, useState } from 'react'
// import { Dimensions } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { TouchableOpacity } from 'react-native-gesture-handler';
// import instance from '../../axiosConfig';
// import { useNavigation } from '@react-navigation/native';


// const HomeScreen = () => {
//   const [user, setUser] = useState({});
//   const [todayClasses, setTodayClasses] = useState([]);
//   const [lastThreeAbsences, setLastThreeAbsences] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [currentDate, setCurrentDate] = useState('');

//   useEffect(() => {
//     fetchUserAndData();
//     getCurrentDate();
//   }, []);

//   const fetchUserAndData = async () => {
//     try {
//       const userDataJson = await AsyncStorage.getItem('userData');
//       if (userDataJson !== null) {
//         const user = JSON.parse(userDataJson);
//         setUser(user);
//         await Promise.all([fetchTodayClasses(user.id), fetchLastThreeAbsences(user.id)]);
//         setIsLoading(false); // Set loading to false once all data is fetched
//       } else {
//         console.log('userData is null');
//       }
//     } catch (error) {
//       console.error('Error fetching user and data:', error.message);
//       Alert.alert('Error', 'Failed to fetch data. Please try again.');
//       setIsLoading(false); // Set loading to false in case of an error
//     }
//   };

//   const getCurrentDate = () => {
//     const date = new Date();
//     const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
//     setCurrentDate(date.toLocaleDateString('en-US', options));
//   };
  

//   const fetchTodayClasses = async (userId) => {
//     try {
//       const response = await instance.get(`/seances/${userId}`);
//       setTodayClasses(response.data.data);
//     } catch (error) {
//       console.error('Error fetching classes of today:', error.message);
//       Alert.alert('Error', 'Failed to fetch classes of today. Please try again.');
//     }
//   };

//   const fetchLastThreeAbsences = async (userId) => {
//     try {
//       const response = await instance.get(`/etudiant/${userId}/absences`);
//       setLastThreeAbsences(response.data.data.slice(-3));
//     } catch (error) {
//       console.error('Error fetching last three absences:', error.message);
//       Alert.alert('Error', 'Failed to fetch last three absences. Please try again.');
//     }
//   };

//   const navigation = useNavigation();
//   const navigateToScanQrCodeScreen = () => {
//     navigation.navigate('ScanQrCodeScreen');
//   };

//   if (isLoading) {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color="#0000ff" />
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.greeting}>Hey {user.name}</Text>
//       <Text style={styles.currentDate}>{currentDate}</Text>

//       <View style={styles.absences}>
//         <Text style={styles.absencestext}>Absences</Text>


//         <View style={styles.table}>
//           <View style={styles.tableRow}>
//             <Text style={styles.columnHeader}>Date</Text>
//             <Text style={styles.columnHeader}>Hour</Text>
//             <Text style={styles.columnHeader}>Class</Text>
//             <Text style={styles.columnHeader}>Status</Text>
//           </View>

//         {lastThreeAbsences.length > 0 ? (

//               lastThreeAbsences.map(item => (
//                 <View key={item.id} style={styles.tableRow}>
//                   <Text style={styles.cell}>{item.date}</Text>
//                   <Text style={styles.cell}>{item.seance.periode.periode}</Text>
//                   <Text style={styles.cell}>{item.seance.element.name}</Text>
//                   <Text style={styles.cell}>hhhhhhhhhhhh</Text>
//                 </View>
//               ))

//           ) : (

//               <View style={styles.noDataContainer}>
//                 <Text>No absences.</Text>
//               </View>

//           )}

//         </View>
//       </View>

//       <View style={styles.classes}>
//         <Text style={styles.classestext}>Today Classes</Text>
//         <View style={styles.table}>

//         {todayClasses.length > 0 ? (

//               todayClasses.map((item) => (
//                 <View key={item.id} style={styles.tableRow}>
//                   <Text style={styles.cell}>{item.element.name}</Text>
//                   <Text style={styles.cell}>{item.periode.periode}</Text>
//                 </View>
//               ))

//         ) : (

//           <View style={styles.noDataContainer}>
//              <Text>No classes for today.</Text>
//            </View>

//         )}
          
//         </View>
//       </View>

//       <TouchableOpacity onPress={navigateToScanQrCodeScreen} >
//         <View style={styles.cercle}>
//           <Text style={styles.text}>Mark your Attendance</Text>
//           <Image style={styles.Image} source={require('../../assets/qr-scan.png')} />
//         </View>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const { width, height } = Dimensions.get('window');

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     padding: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   horizontalLine: {
//     borderBottomWidth: 1,
//     borderBottomColor: '#5D5757',
//     width: '80%',
//     marginTop: 10,
//     marginBottom: 20,
//   },

//   cercle: {
//     backgroundColor: 'white',
//     width: 125,
//     height: 119,
//     borderRadius: 100,
//     marginBottom: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   text: {
//     textAlign: 'center',
//     fontWeight: 'bold',
//     marginTop: 15,
//   },
//   Image: {
//     width: 41,
//     height: 44,
//     marginTop: 10,
//   },
//   classes: {
//     backgroundColor: '#FAF5F5',
//     width: '100%',
//     padding: 20,
//     borderRadius: 23,
//     marginBottom: 40,
//     alignItems: 'center',
//   },
//   classestext: {
//     textAlign: 'center',
//     fontWeight: 'bold',
//     marginTop: 0,
//     marginBottom: 15,
//     fontSize: 20,
//   },
//   absences: {
//     backgroundColor: 'white',
//     width: '100%',
//     // padding: 20,
//     borderRadius: 23,
//     marginBottom: 40,
//     marginTop: 20,
//     alignItems: 'center',
//   },
//   absencestext: {
//     textAlign: 'center',
//     fontWeight: 'bold',
//     backgroundColor: '#dfdfdf',
//     width: '100%',
//     // borderRadius: 23,
//     // borderTopLeftRadius: 0,
//     // borderTopRightRadius: 0,
//     marginTop: 0,
//     marginBottom: 15,
//     fontSize: 20,
//   },
//   table: {
//     width: '100%',
//   },
//   tableRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 10,
//   },
//   columnHeader: {
//     fontWeight: 'bold',
//     flex: 1,
//     textAlign: 'center',
//     fontSize: 15,
//   },
//   cell: {
//     flex: 1,
//     textAlign: 'center',
//     fontSize: 11,
//   },
//   greeting: {
//     textAlign: 'center',
//     fontWeight: 'bold',
//     fontSize: 24,
//     marginBottom: 10,
//   },
//   currentDate: {
//     textAlign: 'center',
//     fontSize: 16,
//     marginBottom: 20,
//   },
// });

// export default HomeScreen;


