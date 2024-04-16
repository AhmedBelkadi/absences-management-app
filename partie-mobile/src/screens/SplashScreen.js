import React, { useEffect } from 'react';
import { StyleSheet, View, Image, Text } from 'react-native';

const SplashScreen = () => {

  return (
    <View style={styles.container}>
        <Image style={styles.image} source={require('../../assets/ttend2.png')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width : '50%',
    height :'28%',
    // marginTop: 10,
    // marginLeft:-65
  }
});

export default SplashScreen;
