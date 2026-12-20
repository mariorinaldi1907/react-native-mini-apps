import React from 'react';
import { Text, SafeAreaView, View, StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const isLandscape = width > height;

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.badge}>
          <Text style={styles.welcomeText}>Hello 👋</Text>
          <Text style={styles.subtitleText}>My name is</Text>
          <View style={styles.nameBox}>
            <Text style={styles.nameText}>Mario Rinaldi 🧠⚽🌍</Text>
            <Text style={styles.pronounText}>(he/him)</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0B2545',
  },
  container: {
    flex: 1,
    flexDirection: isLandscape ? 'row' : 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  badge: {
    backgroundColor: '#FFA500',
    borderRadius: 30,
    paddingVertical: isLandscape ? 40 : 30,
    paddingHorizontal: isLandscape ? 60 : 30,
    alignItems: 'center',
    maxWidth: 600,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  welcomeText: {
    fontSize: 45,
    textTransform: 'uppercase',
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
  },
  subtitleText: {
    fontSize: 20,
    textTransform: 'uppercase',
    fontWeight: '600',
    color: 'white',
    marginBottom: 20,
    textAlign: 'center',
  },
  nameBox: {
    backgroundColor: '#FFFDD0',
    paddingVertical: 25,
    paddingHorizontal: 30,
    borderRadius: 17,
    borderWidth: 0,
    borderColor: '#0B2545',
    width: '100%',
    alignItems: 'center',
  },
  nameText: {
    fontSize: 36,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#0B2545',
  },
  pronounText: {
    fontSize: 16,
    marginTop: 8,
    color: '#444',
  },
});
