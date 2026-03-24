import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  SafeAreaView,
  ActivityIndicator,
  StatusBar,
  TouchableOpacity,
  RefreshControl,
  Platform,
  Alert,
} from 'react-native';
import axios from 'axios';
import DesignerCard from '../components/DesignerCard';

const BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:5000' : 'http://localhost:5000';
const API_URL = `${BASE_URL}/api/designers`;

export default function HomeScreen({ navigation }) {
  const [designers, setDesigners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [locationFilter, setLocationFilter] = useState('');
  const [specializationFilter, setSpecializationFilter] = useState('');

  const fetchDesigners = useCallback(async (isRefreshing = false) => {
    try {
      if (!isRefreshing) setLoading(true);
      const response = await axios.get(API_URL, {
        params: {
          location: locationFilter,
          specialization: specializationFilter,
        },
      });
      setDesigners(response.data);
    } catch (error) {
      console.error('Error fetching designers:', error);
      Alert.alert('Error', 'Could not connect to the server');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [locationFilter, specializationFilter]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchDesigners();
    });
    return unsubscribe;
  }, [navigation, fetchDesigners]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchDesigners(true);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setDesigners(designers.filter(d => d.id !== id));
      Alert.alert('Success', 'Designer removed');
    } catch (error) {
      Alert.alert('Error', 'Failed to delete designer');
    }
  };

  const handleEdit = (designer) => {
    navigation.navigate('EditDesigner', { designer });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Designer Space</Text>
          <Text style={styles.subtitle}>Discover elite creative talent</Text>
        </View>
      </View>

      <View style={styles.filterContainer}>
        <View style={styles.searchBar}>
          <TextInput
            style={styles.filterInput}
            placeholder="🌍 Any Location"
            value={locationFilter}
            onChangeText={setLocationFilter}
            placeholderTextColor="#999"
          />
        </View>
        <View style={styles.searchBar}>
          <TextInput
            style={styles.filterInput}
            placeholder="🎨 Specialization"
            value={specializationFilter}
            onChangeText={setSpecializationFilter}
            placeholderTextColor="#999"
          />
        </View>
      </View>

      {loading && !refreshing ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#6200ee" />
          <Text style={styles.loadingText}>Fetching designers...</Text>
        </View>
      ) : (
        <FlatList
          data={designers}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <DesignerCard
              designer={item}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#6200ee']} />
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyText}>No designers found</Text>
              <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#1a1a1a',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
    fontWeight: '500',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    height: 48,
    backgroundColor: '#fff',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#eee',
  },
  filterInput: {
    flex: 1,
    paddingHorizontal: 15,
    fontSize: 14,
    color: '#1a1a1a',
  },
  list: {
    padding: 20,
    paddingTop: 10,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  loadingText: {
    marginTop: 12,
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
});
