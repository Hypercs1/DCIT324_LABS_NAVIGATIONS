import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

// dummy timetable entries
const timetable = [
  { id: '1', day: 'Monday',    time: '8:00 - 10:00 AM',  course: 'DCIT 324', venue: 'JQB Room 12' },
  { id: '2', day: 'Monday',    time: '10:30 - 12:30 PM', course: 'DCIT 318', venue: 'N Block 05' },
  { id: '3', day: 'Tuesday',   time: '8:00 - 10:00 AM',  course: 'DCIT 312', venue: 'E-Learning Centre' },
  { id: '4', day: 'Wednesday', time: '1:00 - 3:00 PM',   course: 'DCIT 308', venue: 'JQB Room 20' },
  { id: '5', day: 'Thursday',  time: '10:30 - 12:30 PM', course: 'DCIT 314', venue: 'N Block 10' },
];

export default function TimetableScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Class Timetable</Text>

      <FlatList
        data={timetable}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.day}>{item.day}</Text>
            <Text style={styles.time}>{item.time}</Text>
            <Text style={styles.course}>{item.course}</Text>
            <Text style={styles.venue}>{item.venue}</Text>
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
  day: {
    fontSize: 15,
    fontWeight: '700',
  },
  time: {
    fontSize: 14,
    color: '#555',
    marginTop: 2,
  },
  course: {
    fontSize: 14,
    color: '#2196F3',
    marginTop: 2,
  },
  venue: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
});
