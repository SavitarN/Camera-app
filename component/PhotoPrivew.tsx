import React from 'react';

import { View, Image, Pressable, StyleSheet, Text } from 'react-native';

type PreviewPhotoProps = {
  photoPath: string;
  onRetake: () => void;
};
const PhotoPrivew: React.FC<PreviewPhotoProps> = ({ photoPath, onRetake }) => {
  return (
    <View style={{ flex: 1 }}>
      <Image
        source={{ uri: 'file://' + photoPath }}
        style={{ flex: 1 }}
        resizeMode="contain"
      />
      <Pressable style={styles.button} onPress={onRetake}>
        <Text style={styles.buttonText}>Retake</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    bottom: 50,
    alignSelf: 'center',
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 50,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default PhotoPrivew;
