import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import axios from 'axios';

const DesignerCard = ({ designer, onEdit, onDelete }) => {
  const handleDelete = () => {
    Alert.alert(
      'Delete Designer',
      `Are you sure you want to delete ${designer.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await onDelete(designer.id);
            } catch (error) {
              Alert.alert('Error', 'Failed to delete designer');
            }
          }
        },
      ]
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.name}>{designer.name}</Text>
          <Text style={styles.specialization}>{designer.specialization}</Text>
        </View>
        <View style={styles.ratingContainer}>
          <Text style={styles.ratingText}>⭐ {Number(designer.rating).toFixed(1)}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.locationContainer}>
          <Text style={styles.locationText}>📍 {designer.location}</Text>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.editButton]}
            onPress={() => onEdit(designer)}
          >
            <Text style={styles.actionButtonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={handleDelete}
          >
            <Text style={styles.actionButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  headerLeft: {
    flex: 1,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1a1a1a',
    letterSpacing: -0.5,
  },
  specialization: {
    fontSize: 14,
    color: '#6200ee',
    fontWeight: '600',
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  ratingContainer: {
    backgroundColor: '#FFF9E6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#FFE082',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFB800',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f5f5f5',
    paddingTop: 15,
  },
  locationContainer: {
    flex: 1,
  },
  locationText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#f3e5f5',
  },
  deleteButton: {
    backgroundColor: '#ffebee',
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '700',
  },
  editButton: {
    backgroundColor: '#6200ee15',
  },
  deleteButton: {
    backgroundColor: '#ff174415',
  },
  editButtonText: {
    color: '#6200ee',
  },
  deleteButtonText: {
    color: '#ff1744',
  },
});

// Overriding actionButtonText colors for clarity
styles.editButtonText = { color: '#6200ee', fontSize: 13, fontWeight: '700' };
styles.deleteButtonText = { color: '#ff1744', fontSize: 13, fontWeight: '700' };

// Re-defining the touchable text to use these
const CustomDesignerCard = ({ designer, onEdit, onDelete }) => {
  const handleDelete = () => {
    Alert.alert(
      'Delete Designer',
      `Are you sure you want to delete ${designer.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            onDelete(designer.id);
          }
        },
      ]
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.name}>{designer.name}</Text>
          <Text style={styles.specialization}>{designer.specialization}</Text>
        </View>
        <View style={styles.ratingContainer}>
          <Text style={styles.ratingText}>⭐ {Number(designer.rating).toFixed(1)}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.locationContainer}>
          <Text style={styles.locationText}>📍 {designer.location}</Text>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.editButton]}
            onPress={() => onEdit(designer)}
          >
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={handleDelete}
          >
            <Text style={styles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CustomDesignerCard;
