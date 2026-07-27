import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

// dummy campus events — each one is tappable and opens EventDetails
const events = [
  {
    id: '1',
    title: 'UG Open Day 2026',
    date: 'August 5, 2026',
    description: 'Tour the campus, meet lecturers, and learn about programmes offered at UG. All prospective students and parents are welcome.',
  },
  {
    id: '2',
    title: 'Tech Career Fair',
    date: 'August 12, 2026',
    description: 'Top tech companies in Ghana will be on campus recruiting interns and fresh graduates. Bring your CV and laptop.',
  },
  {
    id: '3',
    title: 'Inter-Hall Sports Festival',
    date: 'August 20, 2026',
    description: 'Annual sports competition between all halls of residence. Events include football, basketball, athletics, and volleyball.',
  },
  {
    id: '4',
    title: 'Hackathon: Build for Ghana',
    date: 'September 1, 2026',
    description: '48-hour hackathon where student teams build apps that solve real problems in Ghanaian communities. Cash prizes for top 3 teams.',
  },
  {
    id: '5',
    title: 'Guest Lecture: AI in Healthcare',
    date: 'September 10, 2026',
    description: 'Dr. Ama Serwah from Google Health will speak about how AI is being used to improve healthcare delivery in West Africa.',
  },
];

export default function FeedScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Campus Feed</Text>

      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          // when the user taps an event, navigate to EventDetails and pass the event data
          <TouchableOpacity
            style={styles.eventRow}
            onPress={() => navigation.navigate('EventDetails', { event: item })}
          >
            <Text style={styles.eventTitle}>{item.title}</Text>
            <Text style={styles.eventDate}>{item.date}</Text>
          </TouchableOpacity>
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
  eventRow: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  eventDate: {
    fontSize: 13,
    color: '#888',
    marginTop: 3,
  },
});
