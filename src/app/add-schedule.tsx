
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

export default function AddScheduleScreen() {
  const [pet, setPet] = useState('');
  const [activity, setActivity] = useState('');
  const [description, setDescription] = useState('');
  const [time, setTime] = useState('');
  const [frequency, setFrequency] = useState('');

  const handleSubmit = () => {
    if (
      pet === '' ||
      activity === '' ||
      description.trim() === '' ||
      time.trim() === '' ||
      frequency === ''
    ) {
      Alert.alert(
        'Missing Information',
        'Please complete all fields.'
      );
      return;
    }

    const timePattern =
      /^(0?[1-9]|1[0-2]):[0-5][0-9]\s?(AM|PM)$/i;

    if (!timePattern.test(time.trim())) {
      Alert.alert(
        'Invalid Time',
        'Enter time in the format 08:00 AM.'
      );
      return;
    }

    Alert.alert(
      'Success!',
      'Your care schedule has been created successfully!',
      [
        {
          text: 'OK',
          onPress: () => router.replace('/care-schedule'),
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
          <Text style={styles.backButton}>← Back to Schedule</Text>
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.emoji}>📅</Text>
          <Text style={styles.heading}>Add New Schedule</Text>
          <Text style={styles.subtitle}>
            Organize your pet's daily care activities.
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

          <Text style={styles.label}>Activity Type *</Text>

          <View style={styles.options}>
            {['Feeding', 'Grooming'].map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.option,
                  activity === item && styles.selectedOption,
                ]}
                onPress={() => setActivity(item)}
              >
                <Text
                  style={[
                    styles.optionText,
                    activity === item && styles.selectedText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Activity Description *</Text>

          <TextInput
            style={styles.input}
            placeholder="e.g. Morning Meal"
            placeholderTextColor="#999"
            value={description}
            onChangeText={setDescription}
          />

          <Text style={styles.label}>Time *</Text>

          <TextInput
            style={styles.input}
            placeholder="e.g. 08:00 AM"
            placeholderTextColor="#999"
            value={time}
            onChangeText={setTime}
          />

          <Text style={styles.label}>Frequency *</Text>

          <View style={styles.options}>
            {['Daily', 'Weekly', 'Once'].map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.option,
                  frequency === item && styles.selectedOption,
                ]}
                onPress={() => setFrequency(item)}
              >
                <Text
                  style={[
                    styles.optionText,
                    frequency === item && styles.selectedText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Submit */}
          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
          >
            <Text style={styles.submitText}>
              Save Schedule
            </Text>
          </TouchableOpacity>

          {/* Cancel */}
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
    fontSize: 25,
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

  options: {
    flexDirection: 'row',
    gap: 10,
  },

  option: {
    flex: 1,
    padding: 13,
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
    fontSize: 13,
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
    fontSize: 16,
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
