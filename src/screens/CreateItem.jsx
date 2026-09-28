import { Component, useState } from 'react';
import {
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const CreateItem = ({ data, setData }) => {
  const [itemName, setItemName] = useState('');
  const [itemStock, setItemStock] = useState('');
  const [isEdit, setisEdit] = useState(false);
  const [editItemId, seteditItemId] = useState(null);
  const [errors, setErrors] = useState({});

  const addItemHandler = () => {
    let newErrors = {};

    // Item name validation
    if (!itemName.trim()) {
      newErrors.itemName = 'Item name is required';
    }

    // Stock validation
    if (!itemStock.trim()) {
      newErrors.itemStock = 'Stock is required';
    } else if (!/^\d+$/.test(itemStock)) {
      newErrors.itemStock = 'Stock must contain only numbers';
    } else if (Number(itemStock) <= 0) {
      newErrors.itemStock = 'Stock must be greater than 0';
    }

    setErrors(newErrors);

    // Stop if validation fails
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const newItem = {
      id: Date.now(),
      name: itemName,
      stock: Number(itemStock),
    };

    setData([...data, newItem]);

    setItemName('');
    setItemStock('');
    setisEdit(false);
  };

  const deleteItemHandler = id => {
    setData(data.filter(item => item.id !== id));
  };

  const editItemHandler = item => {
    setisEdit(true);
    setItemName(item.name);
    setItemStock(item.stock.toString()); // Automatically fill the stock input
    seteditItemId(item.id);
  };

  const updateItemHandler = () => {
    setData(
      data.map(item =>
        // Replaced setItemStock with itemStock
        item.id === editItemId
          ? { ...item, name: itemName, stock: itemStock }
          : item,
      ),
    );

    // Reset the form after editing
    setItemName('');
    setItemStock('');
    setisEdit(false);
    seteditItemId(null);
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter Item Name..."
        placeholderTextColor={'#999'}
        style={[styles.input, errors.itemName && { borderColor: 'red' }]}
        value={itemName}
        onChangeText={text => {
          setItemName(text);

          if (errors.itemName) {
            setErrors({
              ...errors,
              itemName: '',
            });
          }
        }}
      />

      {errors.itemName && (
        <Text style={{ color: 'red' }}>{errors.itemName}</Text>
      )}

      <TextInput
        placeholder="Enter Item Stock..."
        placeholderTextColor={'#999'}
        style={[styles.input, errors.itemStock && { borderColor: 'red' }]}
        value={itemStock}
        onChangeText={text => {
          setItemStock(text);

          if (errors.itemStock) {
            setErrors({
              ...errors,
              itemStock: '',
            });
          }
        }}
        keyboardType="numeric"
      />

      {errors.itemStock && (
        <Text style={{ color: 'red' }}>{errors.itemStock}</Text>
      )}

      <Pressable
        style={styles.addButton}
        onPress={() => (isEdit ? updateItemHandler() : addItemHandler())}
      >
        <Text style={styles.btnText}>
          {isEdit ? 'Edit Item in Stock' : 'Add Item Stock'}
        </Text>
      </Pressable>

      <View style={{ marginTop: 10 }}>
        <Text style={styles.headingText}>All Items in the stock</Text>

        <FlatList
          data={data}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View
              style={[
                styles.itemContainer,
                { backgroundColor: item.stock < 20 ? '#FFCCCC' : '#D7F6BF' },
              ]}
            >
              <Text style={styles.itemText}>{item.name}</Text>
              <View style={{ flexDirection: 'row', gap: 20 }}>
                <Text style={styles.itemText}>{item.stock}</Text>

                <Pressable onPress={() => editItemHandler(item)}>
                  <Text style={styles.itemText}>Edit</Text>
                </Pressable>

                <Pressable onPress={() => deleteItemHandler(item.id)}>
                  <Text style={styles.itemText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
          contentContainerStyle={{ gap: 10 }}
        />
      </View>
    </View>
  );
};

export default CreateItem;

const styles = StyleSheet.create({
  container: {
    paddingVertical: '4%',
    gap: 10,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#000000',
    borderRadius: 7,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  addButton: {
    backgroundColor: '#CABFEEFF',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  headingText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
  },
  itemText: {
    fontWeight: '400',
    fontSize: 14,
  },
});
