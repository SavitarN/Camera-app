import React, { useState } from 'react';
import { View, Pressable, StyleSheet, Text } from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
} from 'react-native-vision-camera';
import PhotoPrivew from '../component/PhotoPrivew';
const CameraScreen: React.FC = () => {
  const { hasPermission, requestPermission } = useCameraPermission();
  const cameraRef = React.useRef<Camera>(null);
  const [cameraPosition, setCameraPosition] = useState<'back' | 'front'>(
    'back',
  );
  const device = useCameraDevice(cameraPosition);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const takePhoto = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePhoto({ flash: 'off' });
        console.log('Photo path:', photo.path);
        setCapturedPhoto(photo.path);
      } catch (e) {
        console.error('Failed to take photo', e);
      }
    }
  };

  if (capturedPhoto) {
    return (
      <PhotoPrivew
        photoPath={capturedPhoto}
        onRetake={() => setCapturedPhoto(null)}
      />
    );
  }
  // If permission is not granted yet
  if (!hasPermission) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Camera permission required.</Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </Pressable>
      </View>
    );
  }

  if (device == null) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading Camera Device...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        ref={cameraRef}
        photo={true}
      />
      <Pressable style={[styles.button, { bottom: 120 }]} onPress={takePhoto}>
        <Text style={styles.buttonText}>Take Photo</Text>
      </Pressable>
      <Pressable
        style={[styles.button, { bottom: 50, backgroundColor: '#28a745' }]}
        onPress={() =>
          setCameraPosition(prev => (prev === 'back' ? 'front' : 'back'))
        }
      >
        <Text style={styles.buttonText}>
          {cameraPosition === 'back' ? 'Switch to Front' : 'Switch to Back'}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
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

export default CameraScreen;
