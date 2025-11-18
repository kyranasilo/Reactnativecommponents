import React from 'react';
import {Image, StyleSheet} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tinyLogo: {
    width: 50,
    height: 50,
  },
  logo: {
    width: 66,
    height: 58,
  },
});

const DisplayAnImage = () => (
  <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <Image
        style={styles.tinyLogo}
        source={require('../assets/favicon.png')}
      />
      <Image
        style={styles.tinyLogo}
        source={require('../assets/favicon.png')}
      />
      <Image
        style={styles.tinyLogo}
        source={require('../assets/favicon.png')}
        />
    </SafeAreaView>
  </SafeAreaProvider>
);

export default DisplayAnImage;