import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

// just some dummy FAQs for the lab
const faqs = [
  {
    id: '1',
    question: 'How do I reset my student portal password?',
    answer:
      'Go to the UG student portal login page and click "Forgot Password". You will receive a reset link on your registered email.',
  },
  {
    id: '2',
    question: 'Where can I find my exam timetable?',
    answer:
      'Your exam timetable is available on the student portal under the "Examinations" tab once it has been published by the registrar.',
  },
  {
    id: '3',
    question: 'How do I contact the IT helpdesk?',
    answer:
      'You can reach the UG IT helpdesk by emailing helpdesk@ug.edu.gh or visiting the CSD building on the Legon campus.',
  },
];

export default function HelpScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Help & Support</Text>

      <FlatList
        data={faqs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.faqItem}>
            <Text style={styles.question}>{item.question}</Text>
            <Text style={styles.answer}>{item.answer}</Text>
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
  faqItem: {
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  question: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  answer: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});
