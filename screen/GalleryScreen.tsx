import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  ImageBase,
  Alert,
  Text,
  Pressable,
} from 'react-native';
import firestore from '@react-native-firebase/firestore';
import Toast from 'react-native-root-toast';

type PhotoItem = {
  id: string;
  image: string;
};

const GalleryScreen: React.FC = () => {
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const deletePhoto = (id: string) => {
    Alert.alert('Delete Photo', 'Are you sure you want to delete this photo?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => handleDelete(id), // call a separate async function
      },
    ]);
  };

  const handleDelete = async (id: string) => {
    try {
      await firestore().collection('photos').doc(id).delete();
      Toast.show('Photo deleted successfully!', {
        duration: Toast.durations.SHORT,
        position: Toast.positions.BOTTOM,
        shadow: true,
        animation: true,
      });
    } catch (error) {
      console.log('Delete failed', error);
      Toast.show('Could not delete photo.', {
        duration: Toast.durations.SHORT,
        position: Toast.positions.BOTTOM,
        shadow: true,
        animation: true,
      });
    }
  };

  useEffect(() => {
    const unsubscribe = firestore()
      .collection('photos')
      .orderBy('timestamp', 'desc')
      .onSnapshot(snapshot => {
        const images = snapshot.docs.map(doc => ({
          id: doc.id,
          image: doc.data().image,
        }));
        setPhotos(images);
        setLoading(false);
      });
    return () => unsubscribe();
  }, []);
  if (loading) {
    return (
      <ActivityIndicator size="large" color="#007BFF" style={{ flex: 1 }} />
    );
  }
  return (
    <View style={styles.container}>
      <FlatList
        data={photos}
        keyExtractor={item => item.id}
        numColumns={3}
        renderItem={({ item }) => (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: `data:image/jpeg;base64,${item.image}` }}
              style={styles.image}
            />
            <Pressable
              style={styles.deleteButton}
              onPress={() => deletePhoto(item.id)}
            >
              <Text style={styles.deleteText}>X</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 5,
  },
  imageContainer: {
    position: 'relative',
    margin: 5,
    overflow: 'visible',
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 15,
  },
  deleteButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: 'rgba(255,0,0,0.7)',
    borderRadius: 15,
    padding: 3,
    width: 25,
    height: 25,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  deleteText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default GalleryScreen;
