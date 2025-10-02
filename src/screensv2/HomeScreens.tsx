import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import AllItems from './AllItems';
import Create from './Create';

const HomeScreens = () => {
  const insets = useSafeAreaInsets();
  const tabs = ['All Items', 'Low Stock', 'Create'];
  const [data, setData] = useState([
    { id: '1', name: 'Chawal', quantity: 10 },
    { id: '2', name: 'Aata', quantity: 5 },
    { id: '3', name: 'Dal', quantity: 8 },
    { id: '4', name: 'Oil', quantity: 12 },
    { id: '5', name: 'Sugar', quantity: 15 },
    { id: '6', name: 'Salt', quantity: 20 },
    { id: '7', name: 'Spices', quantity: 7 },
    { id: '8', name: 'Tea', quantity: 9 },
    { id: '9', name: 'Coffee', quantity: 11 },
    { id: '10', name: 'Butter', quantity: 6 },
    { id: '11', name: 'Bread', quantity: 14 },
    { id: '12', name: 'Eggs', quantity: 18 },
    { id: '13', name: 'Milk', quantity: 4 },
    { id: '14', name: 'Cheese', quantity: 3 },
    { id: '15', name: 'Yogurt', quantity: 13 },
    { id: '16', name: 'Fruits', quantity: 16 },
    { id: '17', name: 'Vegetables', quantity: 19 },
    { id: '18', name: 'Snacks', quantity: 2 },
  ]);

  const [view, setView] = useState<number>(2);
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.buttonContainer}>
        {tabs.map((tab, index) => (
          <Pressable
            key={index}
            style={[styles.button, view === index && styles.activeButton]}
            onPress={() => setView(index)}
          >
            <Text
              style={[
                styles.buttonText,
                view === index && styles.activeButtonText,
              ]}
            >
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>
      <View>
        {view === 0 ? (
          <AllItems data={data} />
        ) : view === 1 ? (
          <AllItems data={data.filter(item => item.quantity < 10)} />
        ) : (
          <Create data={data} setData={setData} />
        )}
      </View>
    </View>
  );
};

export default HomeScreens;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    padding: '4%',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 38,
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: '4%',
    gap: 10,
  },
  button: {
    paddingHorizontal: '4%',
    paddingVertical: '2%',
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  buttonText: {
    fontSize: 14,
    color: 'coral',
    fontWeight: '600',
  },
  activeButton: {
    backgroundColor: 'coral',
    borderColor: 'coral',
  },
  activeButtonText: {
    color: 'white',
  },
});
