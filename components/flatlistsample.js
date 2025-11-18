import React from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  StatusBar,
  // IMPORTANTE: Nagdagdag tayo ng ScrollView at TouchableOpacity
  ScrollView, 
  TouchableOpacity,
} from 'react-native'; 
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const DATA = [
  // ... (Data ay pareho)
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: 'First Item',
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: 'Second Item',
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: 'Third Item',
  },
  // Magdagdag pa ng maraming items para makita mo ang scrolling
  {id: 'a', title: 'Item 4'},
  {id: 'b', title: 'Item 5'},
  {id: 'c', title: 'Item 6'},
  {id: 'd', title: 'Item 7'},
  {id: 'e', title: 'Item 8'},
  {id: 'f', title: 'Item 9'},
  {id: 'g', title: 'Item 10'},
  {id: 'h', title: 'Item 11'},
];

const Item = ({title}) => (
  <View style={styles.item}>
    <Text style={styles.title}>{title}</Text>
  </View>
);

// --- BAGONG HEADER/FOOTER COMPONENTS ---
const ListHeader = () => (
  <View style={styles.header}>
    <Text style={styles.headerText}>Ito ang Header ng Listahan</Text>
    <Text style={styles.subheaderText}>I-scroll pababa para makita ang mga item at ang footer.</Text>
  </View>
);

const ListFooter = () => (
  <View style={styles.footer}>
    <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>Pindutin para sa Ibang Aksyon</Text>
    </TouchableOpacity>
    <Text style={styles.footerText}>Katapusan ng listahan.</Text>
  </View>
);
// ----------------------------------------

const FlatlistExample = () => (
  <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <FlatList
        data={DATA}
        renderItem={({item}) => <Item title={item.title} />}
        keyExtractor={item => item.id}
        // Ginamit ang ListHeaderComponent at ListFooterComponent
        ListHeaderComponent={ListHeader} 
        ListFooterComponent={ListFooter}
      />
    </SafeAreaView>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
    backgroundColor: '#fff', // White background
  },
  // ... (Other styles are the same)
  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
  },
  title: {
    fontSize: 24, // Binabaan ng konti ang font size para mas maganda tingnan
  },
  // --- BAGONG STYLES ---
  header: {
    padding: 20,
    backgroundColor: '#e6e6fa', // Lavender
    marginBottom: 10,
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subheaderText: {
    fontSize: 16,
    color: '#555',
    marginTop: 5,
  },
  footer: {
    padding: 20,
    marginTop: 10,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#888',
    marginTop: 10,
  },
  button: {
    backgroundColor: '#6a5acd', // Slate Blue
    padding: 15,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
export default FlatlistExample;