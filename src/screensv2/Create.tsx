import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  FlatList,
} from 'react-native';
import React, { useState } from 'react';

interface Item {
  id: string;
  name: string;
  quantity: number;
}

interface CreateProps {
  data: Item[];
  setData: React.Dispatch<React.SetStateAction<Item[]>>;
}

const Create = ({ data, setData }: CreateProps) => {
  const [itemName, setItemName] = useState('');
  const [inputquantity, setQuantity] = useState<number>(0);
  const [editMode, setEditMode] = useState(false);
  const [activeId, setActiveid] = useState('');

  const removeItem = (id: string) => {
    let freshData = data.filter(item => item.id !== id);
    setData(freshData);
  };

  const addItem = () => {
    if (editMode) {
      removeItem(activeId);
      let newItem: Item = {
        id: activeId,
        name: itemName,
        quantity: inputquantity,
      };

      console.log(newItem);
      setData(prev => {
        return [newItem, ...prev];
      });
      setEditMode(false);
      setActiveid('');
      setQuantity(0);
      setItemName('');
    } else {
      if (itemName.length === 0 || inputquantity <= 0) return;
      let newItem: Item = {
        id: Date.now().toString(),
        name: itemName,
        quantity: inputquantity,
      };

      setData(prev => {
        return [newItem, ...prev];
      });

      setQuantity(0);
      setItemName('');
    }
  };

  const editItem = (item: Item) => {
    setEditMode(true);
    setActiveid(item.id);
    setItemName(item.name);
    setQuantity(item.quantity);
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter item name..."
        style={styles.input}
        value={itemName}
        onChangeText={setItemName}
      />
      <TextInput
        placeholder="Enter quantity available..."
        style={styles.input}
        keyboardType="numeric"
        value={inputquantity.toString()}
        onChangeText={(text) => setQuantity(Number(text) || 0)}
      />

      <Pressable
        style={styles.button}
        onPress={addItem}
      >
        <Text style={styles.buttonText}>
          {!editMode ? 'Create Item' : 'Edit Item'}
        </Text>
      </Pressable>

      <View style={{ paddingVertical: 10, height: '95%' }}>
        <View style={styles.headerContainer}>
          <Text style={styles.itemTextHeading}>All items in the stocks </Text>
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
              <View style={styles.modifyContainer}>
                <Text style={styles.itemText}>{item.name}</Text>
                <Text style={styles.quantityText}>({item.quantity})</Text>
              </View>
              <View style={styles.modifyContainer}>
                <Pressable
                  style={styles.modifyButton}
                  onPress={() => editItem(item)}
                >
                  <Text style={styles.modifyButtonText}>Edit</Text>
                </Pressable>
                <Pressable
                  style={styles.modifyButton}
                  onPress={() => removeItem(item.id)}
                >
                  <Text style={styles.modifyButtonText}>Remove</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Create;

const styles = StyleSheet.create({
  modifyContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  modifyButton: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: 'white',
    borderRadius: 7,
  },
  modifyButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  container: {
    height: '80%',
    width: '100%',
    marginTop: 20,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1.5,
    borderRadius: 7,
    paddingHorizontal: 10,
    marginVertical: 8,
    fontSize: 14,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 7,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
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
