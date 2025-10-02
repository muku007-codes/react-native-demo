import { FlatList, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const AllItems = ({ data }) => {
  return (
    <View style={{ paddingVertical: 10, height: '95%' }}>
      <View style={styles.headerContainer}>
        <Text style={styles.itemTextHeading}>Items</Text>
        <Text style={styles.quantityTextHeading}>Quantity</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={item => item.id}
        contentContainerStyle={{ gap: 10, marginTop: 0 }}
        scrollEnabled={true}
        renderItem={({ item }) => (
          <View
            style={[
              styles.itemContainer,
              item.quantity < 10 && styles.lowStockContainer,
            ]}
          >
            <Text style={styles.itemText}>{item.name}</Text>
            <Text style={styles.quantityText}>{item.quantity}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default AllItems;

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  itemTextHeading: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  quantityTextHeading: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  itemText: {
    fontWeight: '600',
    fontSize: 14,
  },
  quantityText: {
    fontWeight: '600',
    fontSize: 14,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: '#baf5b2ff',
    borderRadius: 7,
  },
  lowStockContainer: {
    backgroundColor: '#f88c9eff',
  },
});
