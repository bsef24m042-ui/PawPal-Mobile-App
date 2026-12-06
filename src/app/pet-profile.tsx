
import { router, useLocalSearchParams } from 'expo-router';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PetProfileScreen() {
  const { name, type, breed, age, gender, weight } =
    useLocalSearchParams();

  const petEmoji = type === 'Cat' ? '🐱' : '🐶';

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.replace('/home')}
        >
          <Text style={styles.backButton}>
            ← Back to Dashboard
          </Text>
        </TouchableOpacity>

        {/* Pet Header */}
        <View style={styles.header}>
          <Text style={styles.petEmoji}>{petEmoji}</Text>

          <Text style={styles.petName}>{name}</Text>

          <Text style={styles.petBreed}>{breed}</Text>

          <Text style={styles.subtitle}>
            Your lovely companion ❤️
          </Text>
        </View>

        {/* Pet Information */}
        <Text style={styles.sectionTitle}>
          Pet Information
        </Text>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Pet Name</Text>
            <Text style={styles.infoValue}>{name}</Text>
          </View>

          <View style={styles.separator} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Pet Type</Text>
            <Text style={styles.infoValue}>{type}</Text>
          </View>

          <View style={styles.separator} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Breed</Text>
            <Text style={styles.infoValue}>{breed}</Text>
          </View>

          <View style={styles.separator} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Age</Text>
            <Text style={styles.infoValue}>{age} years</Text>
          </View>

          <View style={styles.separator} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Gender</Text>
            <Text style={styles.infoValue}>{gender}</Text>
          </View>

          <View style={styles.separator} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Weight</Text>
            <Text style={styles.infoValue}>{weight} kg</Text>
          </View>
        </View>

        {/* Pet Care Options */}
        <Text style={styles.sectionTitle}>
          Pet Care
        </Text>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push('/care-schedule')}
        >
          <Text style={styles.menuEmoji}>🍽️</Text>

          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>
              Care Schedule
            </Text>
            <Text style={styles.menuDescription}>
              Feeding and grooming activities
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push('/health-records')}
        >
          <Text style={styles.menuEmoji}>💉</Text>

          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>
              Health Records
            </Text>
            <Text style={styles.menuDescription}>
              Vaccination and health information
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* Back to Dashboard */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace('/home')}
        >
          <Text style={styles.buttonText}>
            Back to Home
          </Text>
        </TouchableOpacity>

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
    paddingBottom: 35,
  },

  backButton: {
    color: '#477B5B',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 12,
  },

  header: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 30,
  },

  petEmoji: {
    fontSize: 85,
  },

  petName: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#376B52',
    marginTop: 12,
  },

  petBreed: {
    fontSize: 16,
    color: '#477B5B',
    marginTop: 5,
  },

  subtitle: {
    fontSize: 13,
    color: '#888888',
    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#294F3D',
    marginBottom: 15,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 18,
    marginBottom: 28,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
  },

  infoLabel: {
    color: '#888888',
    fontSize: 14,
  },

  infoValue: {
    color: '#345D47',
    fontSize: 14,
    fontWeight: 'bold',
  },

  separator: {
    height: 1,
    backgroundColor: '#EDF0EA',
  },

  menuCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  menuEmoji: {
    fontSize: 30,
    marginRight: 15,
  },

  menuInfo: {
    flex: 1,
  },

  menuTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#345D47',
  },

  menuDescription: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
  },

  arrow: {
    fontSize: 26,
    color: '#477B5B',
  },

  button: {
    backgroundColor: '#477B5B',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
