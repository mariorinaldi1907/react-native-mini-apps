import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function HomeScreenCell(props) {
  return (
    <TouchableOpacity onPress={props.action} activeOpacity={0.85}>
      <View style={styles.cardContainer}>
        <View style={styles.card}>
          <Image source={props.imgUri} style={styles.image} />
          <View style={styles.etaBadge}>
            <Text style={styles.etaText}>{props.eta}{"\n"}mins</Text>
          </View>
          <View style={styles.details}>
            <Text style={styles.title}>{props.title}</Text>
            <Text style={styles.subtitle}>{props.tagline}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 10,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 165,
  },
  etaBadge: {
    position: 'absolute',
    bottom: 70,
    right: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  etaText: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    color: '#333',
  },
  details: {
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 13.5,
    marginTop: 3,
    color: '#6B7280',
  },
});
