// src/components/screens/JudgeDashboard.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
  StatusBar,
  SafeAreaView,
} from 'react-native';

const JudgeDashboard = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');

  // Sample hackathon data
  const hackathons = [
    {
      id: 1,
      title: "TenAI's Jalgaon Programmer's Day Hackathon 2025",
      description: "TenAI's Jalgaon Programmer's Day Hackathon 2025 is a regional innovation camp.",
      location: "Jalgaon",
      date: "13 Sep 2025",
      status: "Ongoing",
      image: require("../../../assets/images/hackathon-image.png"), // Will use fallback
      isBookmarked: true,
    },
  ];

  const handleViewDetails = (hackathon) => {
    console.log('View details for:', hackathon.title);
    if (navigation && navigation.navigate) {
      navigation.navigate('HackathonDetails', { hackathon });
    }
  };

  const toggleBookmark = (hackathonId) => {
    console.log('Toggle bookmark for:', hackathonId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#4A90E2" barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.welcomeText}>Welcome James</Text>
          <TouchableOpacity style={styles.notificationButton}>
            <View style={styles.notificationIcon}>
              <Text style={styles.bellText}>🔔</Text>
            </View>
          </TouchableOpacity>
        </View>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search here"
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
          />
          <TouchableOpacity style={styles.voiceButton}>
            <Text style={styles.voiceIcon}>🎤</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {hackathons.map((hackathon) => (
          <View key={hackathon.id} style={styles.hackathonCard}>
            {/* Image Container */}
            <View style={styles.imageContainer}>
              {/* Fallback colored rectangle since we don't have the exact image */}
              <View style={styles.imageFallback}>
                <View style={styles.fallbackContent}>
                  <View style={styles.peopleIcons}>
                    <View style={styles.personIcon} />
                    <View style={styles.personIcon} />
                    <View style={styles.personIcon} />
                    <View style={styles.laptopIcon} />
                  </View>
                </View>
              </View>
              
              <TouchableOpacity 
                style={styles.bookmarkButton}
                onPress={() => toggleBookmark(hackathon.id)}
              >
                <Text style={styles.bookmarkIcon}>📋</Text>
              </TouchableOpacity>
            </View>

            {/* Card Content */}
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <Text style={styles.hackathonTitle}>{hackathon.title}</Text>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>{hackathon.status}</Text>
                </View>
              </View>

              <Text style={styles.hackathonDescription}>
                {hackathon.description}
              </Text>

              <View style={styles.detailsRow}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Location:</Text>
                  <Text style={styles.detailValue}>{hackathon.location}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Date:</Text>
                  <Text style={styles.detailValue}>{hackathon.date}</Text>
                </View>
              </View>

              <TouchableOpacity 
                style={styles.viewDetailsButton}
                onPress={() => handleViewDetails(hackathon)}
              >
                <Text style={styles.viewDetailsText}>view details</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIconActive}>🏠</Text>
          <Text style={[styles.navText, styles.navTextActive]}>Dashboard</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📊</Text>
          <Text style={styles.navText}>Submission</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📋</Text>
          <Text style={styles.navText}>Leaderboard</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#4A90E2',
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  notificationButton: {
    padding: 8,
  },
  notificationIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bellText: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  voiceButton: {
    padding: 4,
  },
  voiceIcon: {
    fontSize: 16,
    color: '#999',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  hackathonCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  imageContainer: {
   alignItems: 'center',
    height: 200,
  },
  imageFallback: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E8F4FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  peopleIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  personIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4A90E2',
    opacity: 0.7,
  },
  laptopIcon: {
    width: 50,
    height: 35,
    borderRadius: 5,
    backgroundColor: '#666',
    opacity: 0.6,
  },
  bookmarkButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 8,
    zIndex: 2,
  },
  bookmarkIcon: {
    fontSize: 18,
  },
  cardContent: {
    padding: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  hackathonTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 10,
    lineHeight: 22,
  },
  statusBadge: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  hackathonDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 16,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  viewDetailsButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  viewDetailsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  navIcon: {
    fontSize: 20,
    color: '#999',
    marginBottom: 4,
  },
  navIconActive: {
    fontSize: 20,
    color: '#4A90E2',
    marginBottom: 4,
  },
  navText: {
    fontSize: 12,
    color: '#999',
  },
  navTextActive: {
    color: '#4A90E2',
    fontWeight: '600',
  },
});

export default JudgeDashboard;