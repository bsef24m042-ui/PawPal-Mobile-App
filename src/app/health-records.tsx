
import { router } from 'expo-router';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HealthRecordsScreen() {
  const records = [
    {
      id: '1',
      pet: 'Buddy',
      type: 'Dog',
      emoji: '🐶',
      vaccine: 'Rabies Vaccine',
      date: '10 March 2026',
      nextDate: '10 March 2027',
      veterinarian: 'Dr. Ahmed',
      status: 'Completed',
    },
    {
      id: '2',
      pet: 'Buddy',
      type: 'Dog',
      emoji: '🐶',
      vaccine: 'DHPP Vaccine',
      date: '15 February 2026',
      nextDate: '15 February 2027',
      veterinarian: 'Dr. Ahmed',
      status: 'Completed',
    },
    {
      id: '3',
      pet: 'Luna',
      type: 'Cat',
      emoji: '🐱',
      vaccine: 'Feline Vaccination',
      date: '20 January 2026',
      nextDate: '20 January 2027',
      veterinarian: 'Dr. Sara',
      status: 'Completed',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        {/* Back Button */}
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerEmoji}>💉</Text>
          <Text style={styles.heading}>Health Records</Text>
          <Text style={styles.subtitle}>
            Keep track of your pets' health and vaccinations.
          </Text>
        </View>

        {/* Overview Card */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewTitle}>
            Health Overview
          </Text>

          <Text style={styles.overviewNumber}>
            {records.length}
          </Text>

          <Text style={styles.overviewDescription}>
            Total vaccination records
          </Text>
        </View>

        {/* Records Heading */}
        <Text style={styles.sectionTitle}>
          Vaccination History
        </Text>

        {/* Record Cards */}
        {records.map((record) => (
          <TouchableOpacity
            key={record.id}
            style={styles.recordCard}
            onPress={() =>
              router.push({
                pathname: '/health-record-details',
                params: {
                  pet: record.pet,
                  type: record.type,
                  emoji: record.emoji,
                  vaccine: record.vaccine,
                  date: record.date,
                  nextDate: record.nextDate,
                  veterinarian: record.veterinarian,
                  status: record.status,
                },
              })
            }
          >
            <View style={styles.recordHeader}>
              <Text style={styles.petEmoji}>
                {record.emoji}
              </Text>

              <View style={styles.recordInfo}>
                <Text style={styles.petName}>
                  {record.pet}
                </Text>

                <Text style={styles.vaccineName}>
                  {record.vaccine}
                </Text>
              </View>

              <Text style={styles.arrow}>›</Text>
            </View>

            <View style={styles.recordDivider} />

            <View style={styles.dateRow}>
              <Text style={styles.dateLabel}>
                Vaccination Date
              </Text>

              <Text style={styles.dateValue}>
                {record.date}
              </Text>
            </View>

            <View style={styles.dateRow}>
              <Text style={styles.dateLabel}>
                Next Due Date
              </Text>

              <Text style={styles.dateValue}>
                {record.nextDate}
              </Text>
            </View>

            <View style={styles.statusContainer}>
              <Text style={styles.statusText}>
                {record.status}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Add Record Button */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/add-health-record')}
        >
          <Text style={styles.addButtonText}>
            + Add Health Record
          </Text>
        </TouchableOpacity>

        {/* Dashboard Button */}
        <TouchableOpacity
          style={styles.dashboardButton}
          onPress={() => router.replace('/home')}
        >
          <Text style={styles.dashboardText}>
            Back to Dashboard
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
    padding: 20,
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
    marginTop: 20,
    marginBottom: 25,
  },

  headerEmoji: {
    fontSize: 50,
  },

  heading: {
    fontSize: 27,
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

  overviewCard: {
    backgroundColor: '#477B5B',
    padding: 22,
    borderRadius: 18,
    marginBottom: 28,
  },

  overviewTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  overviewNumber: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 10,
  },

  overviewDescription: {
    color: '#E9F2E9',
    fontSize: 12,
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#294F3D',
    marginBottom: 15,
  },

  recordCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 16,
    marginBottom: 15,
  },

  recordHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  petEmoji: {
    fontSize: 35,
    marginRight: 13,
  },

  recordInfo: {
    flex: 1,
  },

  petName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#345D47',
  },

  vaccineName: {
    fontSize: 13,
    color: '#888888',
    marginTop: 5,
  },

  arrow: {
    fontSize: 26,
    color: '#477B5B',
  },

  recordDivider: {
    height: 1,
    backgroundColor: '#EDF0EA',
    marginVertical: 13,
  },

  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  dateLabel: {
    fontSize: 12,
    color: '#888888',
  },

  dateValue: {
    fontSize: 12,
    color: '#345D47',
    fontWeight: '600',
  },

  statusContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#E3EDE2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginTop: 5,
  },

  statusText: {
    color: '#477B5B',
    fontSize: 11,
    fontWeight: 'bold',
  },

  addButton: {
    backgroundColor: '#477B5B',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  dashboardButton: {
    backgroundColor: '#E3EDE2',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },

  dashboardText: {
    color: '#376B52',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
