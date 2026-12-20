import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import HomeScreenCell from './HomeScreenCell';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.section}>
        <HomeScreenCell
          title="Mario's Bistro"
          tagline="Italian, Pasta, SGD $$"
          eta="25-35"
          imgUri={require('../assets/Restaurant2.jpg')}
          action={() =>
            navigation.navigate('Menu', {
              items: [
                {
                  title: 'Signature Pasta',
                  contents: [
                    {
                      title: 'Truffle Tagliatelle — SGD 22.90',
                      imgUri: require('../assets/Truffle-Tagliatelle.jpg'),
                      available: true,
                    },
                    {
                      title: 'Spaghetti Carbonara — SGD 19.50',
                      imgUri: require('../assets/Spaghetti-Carbonara.jpg'),
                      available: true,
                    },
                    {
                      title: 'Lobster Ravioli — SGD 27.30',
                      imgUri: require('../assets/Lobster-Ravioli.jpg'),
                      available: false,
                    },
                  ],
                },
              ],
            })
          }
        />

        <HomeScreenCell
          title="Rinaldi's Grill"
          tagline="Steakhouse, Fusion, SGD $$$"
          eta="40-55"
          imgUri={require('../assets/Restaurant1.jpg')}
          action={() =>
            navigation.navigate('Menu', {
              items: [
                {
                  title: 'Grill Specials',
                  contents: [
                    {
                      title: 'Wagyu Striploin (250g) — SGD 48.00',
                      imgUri: require('../assets/Wagyu-Striploin.jpg'),
                      available: true,
                    },
                    {
                      title: 'Charcoal Lamb Rack — SGD 42.50',
                      imgUri: require('../assets/Charcoal-Lamb.jpg'),
                      available: true,
                    },
                    {
                      title: 'Seared Duck Breast — SGD 35.90',
                      imgUri: require('../assets/Seared-Duck.jpg'),
                      available: false,
                    },
                  ],
                },
              ],
            })
          }
        />

        <HomeScreenCell
          title="Juan's Cantina"
          tagline="Mexican Street Food, SGD $"
          eta="15-25"
          imgUri={require('../assets/Restaurant3.jpg')}
          action={() =>
            navigation.navigate('Menu', {
              items: [
                {
                  title: 'Tacos',
                  contents: [
                    {
                      title: 'Carnitas Taco — SGD 4.90',
                      imgUri: require('../assets/CarnitasTaco.jpg'),
                      available: true,
                    },
                    {
                      title: 'Fish Baja Taco — SGD 5.50',
                      imgUri: require('../assets/CarnitasTaco2.jpg'),
                      available: true,
                    },
                    {
                      title: 'Veggie Guac Taco — SGD 4.20',
                      imgUri: require('../assets/CarnitasTaco3.jpg'),
                      available: false,
                    },
                  ],
                },
              ],
            })
          }
        />

        <HomeScreenCell
          title="Café Carlos"
          tagline="Spanish Breakfast, SGD $$"
          eta="20-30"
          imgUri={require('../assets/Restaurant4.jpg')}
          action={() =>
            navigation.navigate('Menu', {
              items: [
                {
                  title: 'Brunch Plates',
                  contents: [
                    {
                      title: 'Pan con Tomate & Jamón — SGD 12.00',
                      imgUri: require('../assets/PanconTomate.jpg'),
                      available: true,
                    },
                    {
                      title: 'Churros & Chocolate — SGD 8.50',
                      imgUri: require('../assets/Churros-Chocolate.jpg'),
                      available: true,
                    },
                    {
                      title: 'Tortilla Española — SGD 10.20',
                      imgUri: require('../assets/TortillaEspanola.jpg'),
                      available: false,
                    },
                  ],
                },
              ],
            })
          }
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fef9f4',
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  section: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
  },
});
