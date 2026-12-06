
import { router, useLocalSearchParams } from 'expo-router';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HealthRecordDetailsScreen() {
  const {
    pet,
    type,
    emoji,
    vaccine,
    date,
    nextDate,
    veterinarian,
    status,
  } = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        {/* Back Button */}
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>
            ← Back to Health Records
          </Text>
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.emoji}>
            {emoji || '💉'}
          </Text>

          <Text style={styles.heading}>
            Health Record Details
          </Text>

          <Text style={styles.subtitle}>
            Complete vaccination information
          </Text>
        </View>

        {/* Record Name */}
        <View style={styles.titleCard}>
          <Text style={styles.vaccineName}>
            {vaccine}
          </Text>

          <Text style={styles.petName}>
            {emoji} {pet}
          </Text>

          <View style={styles.statusContainer}>
            <Text style={styles.statusText}>
              {status}
            </Text>
          </View>
        </View>

        {/* Record Information */}
        <Text style={styles.sectionTitle}>
          Record Information
        </Text>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Pet Name</Text>
            <Text style={styles.value}>{pet}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.label}>Pet Type</Text>
            <Text style={styles.value}>{type}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.label}>Vaccine / Treatment</Text>
            <Text style={styles.value}>{vaccine}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.label}>Record Date</Text>
            <Text style={styles.value}>{date}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.label}>Next Due Date</Text>
            <Text style={styles.value}>{nextDate}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.label}>Veterinarian</Text>
            <Text style={styles.value}>{veterinarian}</Text>
          </View>
        </View>

        {/* Dashboard Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace('/health-records')}
        >
          <Text style={styles.buttonText}>
            Back to Health Records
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
    fontSize: 55,
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#376B52',
    marginTop: 10,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 13,
    color: '#888888',
    marginTop: 7,
  },

  titleCard: {
    backgroundColor: '#477B5B',
    padding: 22,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 28,
  },

  vaccineName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  petName: {
    color: '#E9F2E9',
    fontSize: 14,
    marginTop: 10,
  },

  statusContainer: {
    backgroundColor: '#E3EDE2',
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 15,
  },

  statusText: {
    color: '#477B5B',
    fontSize: 12,
    fontWeight: 'bold',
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
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },

  label: {
    color: '#888888',
    fontSize: 13,
    flex: 1,
  },

  value: {
    color: '#345D47',
    fontSize: 13,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'right',
  },

  divider: {
    height: 1,
    backgroundColor: '#EDF0EA',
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
