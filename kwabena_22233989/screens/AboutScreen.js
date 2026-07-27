import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>About Campus Connect</Text>
      <Text style={styles.description}>
        A simple student companion app for University of Ghana students to stay
        connected with campus life, courses, and events.
      </Text>

      {/* student info as required by the lab */}
      <View style={styles.studentInfo}>
        <Text style={styles.label}>Developer</Text>
        <Text style={styles.value}>Kwabena</Text>

        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>22233989</Text>
      </View>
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
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
    marginBottom: 30,
  },
  studentInfo: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 16,
  },
  label: {
    fontSize: 12,
    color: '#999',
    marginTop: 12,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 2,
  },
});
