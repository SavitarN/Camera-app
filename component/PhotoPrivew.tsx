import React, { useState } from 'react';

import {
  View,
  Image,
  Pressable,
  StyleSheet,
  Text,
  Alert,
  ActivityIndicator,
} from 'react-native';
import firestore from '@react-native-firebase/firestore';
import RNFS from 'react-native-fs';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import GalleryScreen from '../screen/GalleryScreen';
type PreviewPhotoProps = {
  photoPath: string;
  onRetake: () => void;
};
const PhotoPrivew: React.FC<PreviewPhotoProps> = ({ photoPath, onRetake }) => {
  const [uploading, setUploading] = useState(false);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const redir = () => {
    setTimeout(() => {
      Alert.alert('Photo Saved To Gallery');
      navigation.navigate('Gallery');
    }, 2000);
  };
  const savePhoto = async () => {
    redir();
    try {
      const photoBase64 = await RNFS.readFile(photoPath, 'base64');

      await firestore().collection('photos').add({
        image: photoBase64,
        timestamp: Date.now(),
      });

      onRetake();
    } catch (error) {
      console.log('upload failed', error);
      setUploading(false);
    }
  };
  return (
    <View style={{ flex: 1 }}>
      <Image
        source={{ uri: 'file://' + photoPath }}
        style={{ flex: 1 }}
        resizeMode="contain"
      />
      {uploading ? (
        <ActivityIndicator size="large" color="#007BFF" style={styles.loader} />
      ) : (
        <View>
          <Pressable style={styles.button} onPress={onRetake}>
            <Text style={styles.buttonText}>Retake</Text>
          </Pressable>
          <Pressable
            style={[styles.button, { bottom: 120, backgroundColor: '#28a745' }]}
            onPress={savePhoto}
          >
            <Text style={styles.buttonText}>Save</Text>
          </Pressable>
        </View>
      )}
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
  loader: {
    position: 'absolute',
    bottom: 100,
    alignSelf: 'center',
  },
});

export default PhotoPrivew;
