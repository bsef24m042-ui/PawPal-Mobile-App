
import { router } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AddHealthRecordScreen() {
  const [pet, setPet] = useState('');
  const [recordType, setRecordType] = useState('');
  const [vaccine, setVaccine] = useState('');
  const [date, setDate] = useState('');
  const [nextDate, setNextDate] = useState('');
  const [veterinarian, setVeterinarian] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    if (
      pet === '' ||
      recordType === '' ||
      vaccine.trim() === '' ||
      date.trim() === '' ||
      nextDate.trim() === '' ||
      veterinarian.trim() === ''
    ) {
      Alert.alert(
        'Missing Information',
        'Please complete all required fields.'
      );
      return;
    }

    const datePattern = /^\d{2}-\d{2}-\d{4}$/;

    if (
      !datePattern.test(date.trim()) ||
      !datePattern.test(nextDate.trim())
    ) {
      Alert.alert(
        'Invalid Date',
        'Enter dates in DD-MM-YYYY format.'
      );
      return;
    }

    const isValidDate = (value: string) => {
      const parts = value.split('-').map(Number);
      const [day, month, year] = parts;

      const parsed = new Date(year, month - 1, day);

      return (
        parsed.getFullYear() === year &&
        parsed.getMonth() === month - 1 &&
        parsed.getDate() === day
      );
    };

    if (!isValidDate(date.trim()) || !isValidDate(nextDate.trim())) {
      Alert.alert(
        'Invalid Date',
        'Please enter valid calendar dates.'
      );
      return;
    }

    const firstDate = new Date(
      ...date.split('-').reverse().map(Number).map((v, i) =>
        i === 1 ? v - 1 : v
      ) as [number, number, number]
    );

    const secondDate = new Date(
      ...nextDate.split('-').reverse().map(Number).map((v, i) =>
        i === 1 ? v - 1 : v
      ) as [number, number, number]
    );

    if (secondDate <= firstDate) {
      Alert.alert(
        'Invalid Due Date',
        'Next due date must be after the record date.'
      );
      return;
    }

    Alert.alert(
      'Success!',
      'Health record has been added successfully!',
      [
        {
          text: 'OK',
          onPress: () => router.replace('/health-records'),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Back Button */}
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>
            ← Back to Health Records
          </Text>
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.emoji}>💉</Text>

          <Text style={styles.heading}>
            Add Health Record
          </Text>

          <Text style={styles.subtitle}>
            Keep your pet's health information updated.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Text style={styles.label}>Select Pet *</Text>

          <View style={styles.options}>
            {['Buddy', 'Luna'].map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.option,
                  pet === item && styles.selectedOption,
                ]}
                onPress={() => setPet(item)}
              >
                <Text
                  style={[
                    styles.optionText,
                    pet === item && styles.selectedText,
                  ]}
                >
                  {item === 'Buddy' ? '🐶 ' : '🐱 '}
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Record Type *</Text>

          <View style={styles.options}>
            {['Vaccination', 'Treatment', 'Checkup'].map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.option,
                  recordType === item && styles.selectedOption,
                ]}
                onPress={() => setRecordType(item)}
              >
                <Text
                  style={[
                    styles.optionText,
                    recordType === item && styles.selectedText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>
            Vaccine / Treatment Name *
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter name"
            placeholderTextColor="#999"
            value={vaccine}
            onChangeText={setVaccine}
          />

          <Text style={styles.label}>
            Record Date *
          </Text>

          <TextInput
            style={styles.input}
            placeholder="DD-MM-YYYY"
            placeholderTextColor="#999"
            value={date}
            onChangeText={setDate}
          />

          <Text style={styles.label}>
            Next Due Date *
          </Text>

          <TextInput
            style={styles.input}
            placeholder="DD-MM-YYYY"
            placeholderTextColor="#999"
            value={nextDate}
            onChangeText={setNextDate}
          />

          <Text style={styles.label}>
            Veterinarian Name *
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter veterinarian name"
            placeholderTextColor="#999"
            value={veterinarian}
            onChangeText={setVeterinarian}
          />

          <Text style={styles.label}>
            Additional Notes
          </Text>

          <TextInput
            style={[styles.input, styles.notesInput]}
            placeholder="Enter additional information"
            placeholderTextColor="#999"
            multiline
            value={notes}
            onChangeText={setNotes}
          />

          {/* Submit Button */}
          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
          >
            <Text style={styles.submitText}>
              Save Health Record
            </Text>
          </TouchableOpacity>

          {/* Cancel Button */}
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => router.back()}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F6EF',
  },

  container: {
    flex: 1,
    backgroundColor: '#F8F6EF',
  },

  content: {
    padding: 22,
    paddingBottom: 40,
  },

  backButton: {
    color: '#477B5B',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 12,
  },

  header: {
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 25,
  },

  emoji: {
    fontSize: 50,
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#376B52',
    marginTop: 10,
  },

  subtitle: {
    fontSize: 13,
    color: '#888888',
    marginTop: 7,
    textAlign: 'center',
  },

  form: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 18,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#345D47',
    marginTop: 17,
    marginBottom: 9,
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#DCE5DC',
    borderRadius: 11,
    paddingHorizontal: 14,
    backgroundColor: '#FAFCF9',
    color: '#333333',
    fontSize: 14,
  },

  notesInput: {
    height: 90,
    textAlignVertical: 'top',
    paddingTop: 13,
  },

  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  option: {
    flex: 1,
    minWidth: '28%',
    padding: 12,
    borderWidth: 1,
    borderColor: '#DCE5DC',
    borderRadius: 11,
    alignItems: 'center',
    backgroundColor: '#FAFCF9',
  },

  selectedOption: {
    backgroundColor: '#477B5B',
    borderColor: '#477B5B',
  },

  optionText: {
    color: '#477B5B',
    fontWeight: '600',
    fontSize: 12,
  },

  selectedText: {
    color: '#FFFFFF',
  },

  submitButton: {
    backgroundColor: '#477B5B',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },

  submitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  cancelButton: {
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },

  cancelText: {
    color: '#A34E43',
    fontWeight: '600',
  },
});
