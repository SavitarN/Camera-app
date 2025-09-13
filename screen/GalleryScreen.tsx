import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  ImageBase,
} from 'react-native';
import firestore from '@react-native-firebase/firestore';

const GalleryScreen: React.FC = () => {
  const [photos, setPhotos] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = firestore()
      .collection('photos')
      .orderBy('timestamp', 'desc')
      .onSnapshot(snapshot => {
        const images = snapshot.docs.map(doc => doc.data().image);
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
        keyExtractor={(_, index) => index.toString()}
        numColumns={3}
        renderItem={({ item }) => (
          <Image
            source={{ uri: `data:image/jpeg;base64,${item}` }}
            style={styles.image}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: 200,
    height: 200,
    margin: 5,
    borderRadius: 30,
  },
});

export default GalleryScreen;
