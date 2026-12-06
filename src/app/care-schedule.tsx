
import { router } from 'expo-router';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CareScheduleScreen() {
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
          <Text style={styles.emoji}>🐾</Text>
          <Text style={styles.heading}>Care Schedule</Text>
          <Text style={styles.subtitle}>
            Keep your pets happy and healthy!
          </Text>
        </View>

        {/* Today's Overview */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewTitle}>Today's Activities</Text>
          <Text style={styles.overviewNumber}>4 Activities</Text>
          <Text style={styles.overviewDescription}>
            Feeding and grooming tasks for your pets
          </Text>
        </View>

        {/* Feeding Section */}
        <Text style={styles.sectionTitle}>🍽️ Feeding Schedule</Text>

        <View style={styles.taskCard}>
          <View style={styles.taskHeader}>
            <Text style={styles.taskEmoji}>🐶</Text>
            <View style={styles.taskInfo}>
              <Text style={styles.petName}>Buddy</Text>
              <Text style={styles.taskDescription}>
                Morning Meal
              </Text>
            </View>
            <Text style={styles.time}>08:00 AM</Text>
          </View>
          <View style={styles.statusContainer}>
            <Text style={styles.status}>Scheduled</Text>
          </View>
        </View>

        <View style={styles.taskCard}>
          <View style={styles.taskHeader}>
            <Text style={styles.taskEmoji}>🐱</Text>
            <View style={styles.taskInfo}>
              <Text style={styles.petName}>Luna</Text>
              <Text style={styles.taskDescription}>
                Evening Meal
              </Text>
            </View>
            <Text style={styles.time}>06:00 PM</Text>
          </View>
          <View style={styles.statusContainer}>
            <Text style={styles.status}>Scheduled</Text>
          </View>
        </View>

        {/* Grooming Section */}
        <Text style={styles.sectionTitle}>🛁 Grooming Schedule</Text>

        <View style={styles.taskCard}>
          <View style={styles.taskHeader}>
            <Text style={styles.taskEmoji}>🐶</Text>
            <View style={styles.taskInfo}>
              <Text style={styles.petName}>Buddy</Text>
              <Text style={styles.taskDescription}>
                Bath and Brushing
              </Text>
            </View>
            <Text style={styles.time}>10:00 AM</Text>
          </View>
          <View style={styles.statusContainer}>
            <Text style={styles.status}>Scheduled</Text>
          </View>
        </View>

        <View style={styles.taskCard}>
          <View style={styles.taskHeader}>
            <Text style={styles.taskEmoji}>🐱</Text>
            <View style={styles.taskInfo}>
              <Text style={styles.petName}>Luna</Text>
              <Text style={styles.taskDescription}>
                Coat Brushing
              </Text>
            </View>
            <Text style={styles.time}>04:00 PM</Text>
          </View>
          <View style={styles.statusContainer}>
            <Text style={styles.status}>Scheduled</Text>
          </View>
        </View>

        {/* Add Schedule Button */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/add-schedule')}
        >
          <Text style={styles.addButtonText}>
            + Add New Schedule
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
    color: '#888888',
    marginTop: 7,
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
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 12,
  },

  overviewDescription: {
    color: '#E9F2E9',
    fontSize: 12,
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#294F3D',
    marginBottom: 15,
    marginTop: 5,
  },

  taskCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 15,
    marginBottom: 13,
  },

  taskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  taskEmoji: {
    fontSize: 35,
    marginRight: 13,
  },

  taskInfo: {
    flex: 1,
  },

  petName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#345D47',
  },

  taskDescription: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
  },

  time: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#477B5B',
  },

  statusContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#E3EDE2',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 15,
    marginTop: 13,
  },

  status: {
    color: '#477B5B',
    fontSize: 11,
    fontWeight: 'bold',
  },

  addButton: {
    backgroundColor: '#477B5B',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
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
