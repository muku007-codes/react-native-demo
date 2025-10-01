import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const home = ({ navigation }) => {
  return (
    <View>
      <Text>home</Text>
      <Text>Welcome to the home screen!</Text>
      <Button title="Click Me" onPress={() => navigation.navigate('Profile', {id: 1, name: 'Mukesh Gehlot'})} />
    </View>
  )
}

export default home

const styles = StyleSheet.create({})