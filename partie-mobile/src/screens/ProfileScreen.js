import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View,  Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import { Dimensions } from 'react-native';

const ProfileScreen = () => {
  const [user, setUser] = useState({}); 
  useEffect(() => {
    fetchUserId()
  }, []);

const fetchUserId = async () => {
  try {    
    const userDataJson = await AsyncStorage.getItem('userData');
    console.log('userDataJson:', userDataJson);
    if (userDataJson !== null) {
      setUser(JSON.parse(userDataJson))
      console.log(JSON.parse(userDataJson));
    } else {
      console.log('userData is null');
    }
  } catch (error) {
    console.error('Error fetching user ID:', error.message);
  }
};
const navigation = useNavigation();

const handleLogout = () => {
  // console.log("hhh");return
  navigation.navigate('Login');

};

const handleEditProfile = () => {
  navigation.navigate('Edit'); // Navigate to the EditProfile screen
};

  return (
    <View style={styles.container}>

        {/* <View style={styles.profile}>
              <TouchableOpacity onPress={handleLogout} style={{visibility: 'hidden'}} >        
                <Image style={styles.log}  />
              </TouchableOpacity>

              {user.gender === 'male' ? (
                <Image style={styles.image} source={require('../../assets/man.png')} />
              ) : (
                <Image style={styles.image} source={require('../../assets/woman.png')} />
              )}
              
              <Text style={styles.name}>{user.name}</Text>
              <View>
                <TouchableOpacity onPress={handleEditProfile}>        
                  <Image style={styles.edit} source={require('../../assets/edit.png')} />
                </TouchableOpacity>
              </View>         
              <View>
                <TouchableOpacity onPress={handleLogout}>        
                  <Image style={styles.logout} source={require('../../assets/log-out.png')} />
                </TouchableOpacity>
              </View>         
              {/* <View  >
                  <TouchableOpacity onPress={handleLogout} >        
                    <Image style={styles.key} source={require('../../assets/log-out.png')} />
                  </TouchableOpacity>
              </View> 
        </View> */}



<View style={styles.profile}>
              {/* <TouchableOpacity onPress={handleLogout} style={{visibility: 'hidden'}} >        
                <Image style={styles.log}  />
              </TouchableOpacity> */}

              {user.gender === 'male' ? (
                <Image style={styles.image} source={require('../../assets/man.png')} />
              ) : (
                <Image style={styles.image} source={require('../../assets/woman.png')} />
              )}
              
              <Text style={styles.name}>{user.name}</Text>
              {/* <View>
              </View>          */}
              <View style={{flex:1,flexDirection:"row",gap:8}} >
                <TouchableOpacity onPress={handleEditProfile}  >        
                  <Image style={styles.edit} source={require('../../assets/edit.png')} />
                </TouchableOpacity>
                <TouchableOpacity onPress={handleLogout}  >        
                  <Image style={styles.logout} source={require('../../assets/log-out.png')} />
                </TouchableOpacity>
              </View>         
              {/* <View  >
                  <TouchableOpacity onPress={handleLogout} >        
                    <Image style={styles.key} source={require('../../assets/log-out.png')} />
                  </TouchableOpacity>
              </View> */}
        </View>












        <View style={styles.info}>
              <Text style={styles.personal}>Personal information</Text>
              <View style={styles.horizontalLine} />
                  <View style={{flex:1,flexDirection:"row",justifyContent:"center",paddingTop:17, borderBottomRightRadius: width *0.1 ,borderBottomLeftRadius: width *0.1 }} > 
                            <View>
                                <Text style={styles.text}>Nom:</Text>
                                <Text style={styles.text}>Apogee:</Text>
                                <Text style={styles.text}>Cin:</Text>
                                <Text style={styles.text}>Cne:</Text>
                                <Text style={styles.text}>Email:</Text>
                                <Text style={styles.text}>NumTele:</Text>
                            </View>
                          <View>
                                <Text style={styles.text}>{user.name}</Text>
                                  <Text style={styles.text}>{user.apogee}</Text>
                                  <Text style={styles.text}>{user.cin}</Text>
                                  <Text style={styles.text}>{user.cne}</Text>
                                  <Text style={styles.text}>{user.email}</Text>
                                  <Text style={styles.text}>{user.numTele}</Text>
                          </View>
                  </View>
        </View>

    </View>
  );
};
const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    padding: width * 0.05, 
  },
  profileImage: {
    width: width * 0.4, 
    height: width * 0.4, 
    borderRadius: width * 0.2, 
    marginBottom: height * 0.03, 
  },
  text: {
    fontSize: width * 0.035, 
    marginBottom: height * 0.0005, 
    marginLeft: width * 0.04, 
    marginTop: height * 0.04, 
    color:"#042552",
    
  },
  horizontalLine: {
    borderBottomWidth: 1, 
    borderBottomColor: 'white', 
    width: '80%', 
    marginLeft:35,
    marginTop:10
  },
  info: {
    backgroundColor: 'rgba(4, 37, 82, 0.2)',
    borderRadius: width * 0.1,
    width: '90%',
    height: '65%',
    // backgroundColor:"red",
    // textAlign:"center"
    // marginTop: height * 0.05, 
  },
  personal: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: width * 0.04, 
    marginTop: height * 0.02, 
    color:"#042552",

  },
  profile: {
    // backgroundColor: 'green',
    // color:"white",
    // paddingBottom:0,
    flex:1,
    flexDirection:"column",
    alignItems:"center",
// justifyContent:"space-around",
    gap:7,
    // marginBottom: height * 0.07, 
  },
  image: {
    width: width * 0.2, 
    height: width * 0.2, 
    // marginTop: height * 0.009,
    // marginLeft: width * 0.372, 
    // marginBottom:10
  },
  name: {
    fontWeight: 'bold',
    fontSize: width * 0.04, 
    // textAlign: 'center',
  },

  my: {
    textAlign: 'center',
    marginTop: height * 0.05, 
    fontWeight: '400',
    fontSize: width * 0.05, 
  },
  edit: {
    width: width * 0.06, 
    height: width * 0.06, 
    // marginLeft: width * 0.39, 
    // marginTop: height * 0.015, 
  },
  logout: {
    width: width * 0.06, 
    height: width * 0.06, 
    // marginLeft: width * 0.49, 
    // marginTop: height * 0.006, 
  },
  // key: {
  //   width: width * 0.055, 
  //   height: width * 0.055,
  //   marginLeft: width * 0.49, 
  //   marginTop: -height * 0.028, 
  // },
});

export default ProfileScreen;
