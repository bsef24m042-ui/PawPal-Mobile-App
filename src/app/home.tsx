
import { router } from 'expo-router';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, Pet Parent! 👋</Text>
            <Text style={styles.subtitle}>Welcome to PawPal</Text>
          </View>
          <Text style={styles.logo}>🐾</Text>
        </View>

        {/* Welcome Card */}
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>Your pet's happiness</Text>
          <Text style={styles.welcomeTitle}>starts here! ❤️</Text>
          <Text style={styles.welcomeText}>
            Keep all your pet care activities organized in one place.
          </Text>
        </View>

        {/* My Pets */}
        <Text style={styles.sectionTitle}>My Pets</Text>

        {/* Buddy Profile Card */}
        <TouchableOpacity
          style={styles.petCard}
          onPress={() =>
            router.push({
              pathname: '/pet-profile',
              params: {
                name: 'Buddy',
                type: 'Dog',
                breed: 'Golden Retriever',
                age: '2',
                gender: 'Male',
                weight: '12',
              },
            })
          }
        >
          <Text style={styles.petEmoji}>🐶</Text>

          <View style={styles.petInfo}>
            <Text style={styles.petName}>Buddy</Text>
            <Text style={styles.petDetails}>
              Golden Retriever • 2 years
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* Luna Profile Card */}
        <TouchableOpacity
          style={styles.petCard}
          onPress={() =>
            router.push({
              pathname: '/pet-profile',
              params: {
                name: 'Luna',
                type: 'Cat',
                breed: 'Persian Cat',
                age: '1',
                gender: 'Female',
                weight: '4.5',
              },
            })
          }
        >
          <Text style={styles.petEmoji}>🐱</Text>

          <View style={styles.petInfo}>
            <Text style={styles.petName}>Luna</Text>
            <Text style={styles.petDetails}>
              Persian Cat • 1 year
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* Add New Pet */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/add-pet')}
        >
          <Text style={styles.addButtonText}>+ Add New Pet</Text>
        </TouchableOpacity>

        {/* Pet Care */}
        <Text style={styles.sectionTitle}>Pet Care</Text>

        {/* Care Schedule */}
        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push('/care-schedule')}
        >
          <Text style={styles.menuEmoji}>🍽️</Text>

          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>Care Schedule</Text>
            <Text style={styles.menuDescription}>
              Feeding and grooming tasks
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* Health Records */}
        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push('/health-records')}
        >
          <Text style={styles.menuEmoji}>💉</Text>

          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>Health Records</Text>
            <Text style={styles.menuDescription}>
              Vaccinations and health details
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.logoutText}>Logout</Text>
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
    paddingBottom: 25,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 25,
  },

  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#294F3D',
  },

  subtitle: {
    fontSize: 14,
    color: '#888888',
    marginTop: 5,
  },

  logo: {
    fontSize: 40,
  },

  welcomeCard: {
    backgroundColor: '#477B5B',
    padding: 23,
    borderRadius: 20,
    marginBottom: 28,
  },

  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  welcomeText: {
    color: '#E9F2E9',
    fontSize: 13,
    marginTop: 12,
    lineHeight: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#294F3D',
    marginBottom: 15,
  },

  petCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  petEmoji: {
    fontSize: 37,
    marginRight: 15,
  },

  petInfo: {
    flex: 1,
  },

  petName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#345D47',
  },

  petDetails: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
  },

  arrow: {
    fontSize: 26,
    color: '#477B5B',
  },

  addButton: {
    backgroundColor: '#E3EDE2',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 28,
  },

  addButtonText: {
    color: '#376B52',
    fontSize: 15,
    fontWeight: 'bold',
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

  logoutButton: {
    backgroundColor: '#F0DFDA',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 35,
  },

  logoutText: {
    color: '#A34E43',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
