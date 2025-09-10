import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';

const Home = () => {
  return (
    <View style={styles.container}>
      <Text> PTA : Photo Taker App where You Click and We Store</Text>
      <Pressable>
        <Text>Click Photos</Text>
      </Pressable>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Home;
