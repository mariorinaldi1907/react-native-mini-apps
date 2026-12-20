import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  Alert,
  TouchableOpacity,
} from 'react-native';

export default function MenuScreen({ route }) {
  const { items } = route.params;

  const handlePress = (item) => {
    if (item.available === false) return;
    Alert.alert("Selected", `You chose: ${item.title}`);
  };

  return (
    <ScrollView style={styles.container}>
      {items.map((section, index) => (
        <View key={index} style={styles.section}>
          <Text style={styles.sectionHeader}>{section.title}</Text>
          {section.contents.map((item, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={() => handlePress(item)}
              activeOpacity={item.available === false ? 1 : 0.7}
              style={[
                styles.menuItem,
                item.available === false && styles.disabledItem,
              ]}
            >
              <Image source={item.imgUri} style={styles.itemImage} />
              <View style={styles.textContainer}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                {!item.available && (
                  <Text style={styles.outOfStock}>Out of Stock</Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fefcf8',
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '700',
    color: '#374151',
    marginVertical: 12,
    marginLeft: 18,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingRight: 10,
    backgroundColor: '#fff',
    marginHorizontal: 10,
    borderRadius: 10,
    marginBottom: 6,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  itemImage: {
    width: 50,
    height: 50,
    borderRadius: 6,
    marginLeft: 10,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 15,
    color: '#1f2937',
  },
  outOfStock: {
    fontSize: 13,
    color: '#b91c1c',
    fontStyle: 'italic',
    marginTop: 2,
  },
  disabledItem: {
    opacity: 0.5,
  },
});
