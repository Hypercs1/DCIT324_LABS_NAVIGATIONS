import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

// dummy announcements — just hardcoded data for the lab
const announcements = [
  {
    id: '1',
    title: 'Mid-Semester Exams Start Next Week',
    date: 'July 21, 2026',
    body: 'All students should check their exam timetable on the student portal.',
  },
  {
    id: '2',
    title: 'Library Hours Extended',
    date: 'July 18, 2026',
    body: 'The Balme Library will now close at 10pm on weekdays during exam season.',
  },
  {
    id: '3',
    title: 'SRC Elections — Nominations Open',
    date: 'July 15, 2026',
    body: 'Interested candidates can pick up nomination forms from the SRC office.',
  },
  {
    id: '4',
    title: 'Campus Wi-Fi Maintenance',
    date: 'July 12, 2026',
    body: 'UGConnect will be down for maintenance on Saturday from 2am to 6am.',
  },
  {
    id: '5',
    title: 'New Shuttle Bus Routes Added',
    date: 'July 10, 2026',
    body: 'Two new routes connecting Night Market to Pentagon have been introduced.',
  },
];

export default function AnnouncementsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Announcements</Text>

      {/* render each announcement as a simple card */}
      <FlatList
        data={announcements}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDate}>{item.date}</Text>
            <Text style={styles.cardBody}>{item.body}</Text>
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
  card: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardDate: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  cardBody: {
    fontSize: 14,
    color: '#444',
    marginTop: 4,
  },
});
