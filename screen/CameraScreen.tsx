import React, { useEffect, useRef, useState } from 'react';
import { View, Pressable, StyleSheet, Text, Animated } from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
} from 'react-native-vision-camera';
import { accelerometer, setUpdateIntervalForType } from 'react-native-sensors';
import { map, filter } from 'rxjs/operators';
import PhotoPrivew from '../component/PhotoPrivew';
const CameraScreen: React.FC = () => {
  const { hasPermission, requestPermission } = useCameraPermission();
  const cameraRef = React.useRef<Camera>(null);
  const [cameraPosition, setCameraPosition] = useState<'back' | 'front'>(
    'back',
  );
  const device = useCameraDevice(cameraPosition);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);

  const tiltAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setUpdateIntervalForType('accelerometer', 100);
  }, []);
  useEffect(() => {
    const subscription = accelerometer
      .pipe(
        map(({ x }) => x),
        filter(x => x !== null),
      )
      .subscribe(x => {
        const tiltDeg = x * 30;
        Animated.spring(tiltAnim, {
          toValue: tiltDeg,
          useNativeDriver: true,
        }).start();
      });

    return () => subscription.unsubscribe();
  }, [tiltAnim]);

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
      {/* Vertical Sensor / Guide that tilts with phone movement */}
      <Animated.View
        style={[
          styles.verticalSensor,
          {
            transform: [
              {
                rotate: tiltAnim.interpolate({
                  inputRange: [-45, 45],
                  outputRange: ['-45deg', '45deg'],
                }),
              },
            ],
          },
        ]}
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
  verticalSensor: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: 'red',
    alignSelf: 'center',
    opacity: 0.7,
  },
});

export default CameraScreen;
