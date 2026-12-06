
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

export default function AddPetScreen() {
  const [petName, setPetName] = useState('');
  const [petType, setPetType] = useState('');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [weight, setWeight] = useState('');

  const handleAddPet = () => {
    if (
      petName.trim() === '' ||
      petType === '' ||
      breed.trim() === '' ||
      age.trim() === '' ||
      gender === '' ||
      weight.trim() === ''
    ) {
      Alert.alert('Missing Information', 'Please fill in all fields.');
      return;
    }

    if (isNaN(Number(age)) || Number(age) < 0) {
      Alert.alert('Invalid Age', 'Please enter a valid age.');
      return;
    }

    if (isNaN(Number(weight)) || Number(weight) <= 0) {
      Alert.alert('Invalid Weight', 'Please enter a valid weight.');
      return;
    }

    Alert.alert(
      'Success!',
      petName + ' has been added successfully!',
      [
        {
          text: 'OK',
          onPress: () => router.replace('/home'),
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backButton}>← Back to Dashboard</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.emoji}>🐾</Text>
        <Text style={styles.heading}>Add New Pet</Text>
        <Text style={styles.subtitle}>
          Tell us a little about your furry friend!
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Pet Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter pet name"
          placeholderTextColor="#999"
          value={petName}
          onChangeText={setPetName}
        />

        <Text style={styles.label}>Pet Type *</Text>

        <View style={styles.options}>
          {['Dog', 'Cat', 'Other'].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.option,
                petType === type && styles.selectedOption,
              ]}
              onPress={() => setPetType(type)}
            >
              <Text
                style={[
                  styles.optionText,
                  petType === type && styles.selectedText,
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Breed *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter breed"
          placeholderTextColor="#999"
          value={breed}
          onChangeText={setBreed}
        />

        <Text style={styles.label}>Age (years) *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter age"
          placeholderTextColor="#999"
          keyboardType="decimal-pad"
          value={age}
          onChangeText={setAge}
        />

        <Text style={styles.label}>Gender *</Text>

        <View style={styles.options}>
          {['Male', 'Female'].map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                gender === item && styles.selectedOption,
              ]}
              onPress={() => setGender(item)}
            >
              <Text
                style={[
                  styles.optionText,
                  gender === item && styles.selectedText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Weight (kg) *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter weight in kg"
          placeholderTextColor="#999"
          keyboardType="decimal-pad"
          value={weight}
          onChangeText={setWeight}
        />

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleAddPet}
        >
          <Text style={styles.submitText}>Add Pet</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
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
    marginTop: 35,
  },
  header: {
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 25,
  },
  emoji: {
    fontSize: 55,
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#376B52',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 13,
    color: '#888',
    marginTop: 7,
    textAlign: 'center',
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#345D47',
    marginTop: 16,
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#DCE5DC',
    borderRadius: 11,
    paddingHorizontal: 14,
    backgroundColor: '#FAFCF9',
    color: '#333',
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
