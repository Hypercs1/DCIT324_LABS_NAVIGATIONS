import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ProfileContext } from '../ProfileContext';

export default function ProfileScreen({ navigation }) {
  // grab the latest profile data from context
  const { profile } = useContext(ProfileContext);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Profile</Text>

      <Text style={styles.label}>Name</Text>
      <Text style={styles.value}>{profile.name}</Text>

      <Text style={styles.label}>Index Number</Text>
      <Text style={styles.value}>{profile.indexNumber}</Text>

      <Text style={styles.label}>Programme</Text>
      <Text style={styles.value}>{profile.programme}</Text>

      <Text style={styles.label}>Level</Text>
      <Text style={styles.value}>{profile.level}</Text>

      <Text style={styles.label}>Bio</Text>
      <Text style={styles.value}>{profile.bio}</Text>

      {/* this pushes EditProfile onto the root stack so it covers everything */}
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate('EditProfile')}
      >
        <Text style={styles.editButtonText}>Edit Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    color: '#999',
    marginTop: 14,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 17,
    fontWeight: '500',
    marginTop: 2,
  },
  editButton: {
    backgroundColor: '#2196F3',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 30,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
