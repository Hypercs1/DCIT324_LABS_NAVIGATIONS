import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

// dummy course data — just hardcoded for the lab
const courses = [
  { id: '1', code: 'DCIT 324', title: 'Mobile Application Development', credits: 3 },
  { id: '2', code: 'DCIT 318', title: 'Human Computer Interaction', credits: 3 },
  { id: '3', code: 'DCIT 312', title: 'Software Engineering', credits: 3 },
  { id: '4', code: 'DCIT 308', title: 'Database Management Systems', credits: 3 },
  { id: '5', code: 'DCIT 314', title: 'Computer Networks', credits: 3 },
];

export default function CoursesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Enrolled Courses</Text>

      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.code}>{item.code}</Text>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.credits}>{item.credits} Credit Hours</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  row: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  code: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2196F3',
  },
  title: {
    fontSize: 16,
    marginTop: 2,
  },
  credits: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
});
