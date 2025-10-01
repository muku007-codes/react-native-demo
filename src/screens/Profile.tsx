import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Profile = ({ navigation, route }) => {
  const id = route.params.id;
  const name = route.params.name;

  return (
    <View>
      <Text>{`ID: ${id}`}</Text>
      <Text>{`Name: ${name}`}</Text>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({});
