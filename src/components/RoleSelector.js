// JudgeDashboard.js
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
      image: require('../../../assets/images/hackathon-image.png'), // You'll need to add this image
      isBookmarked: false,
    },
    // Add more hackathons as needed
  ];

  const handleViewDetails = (hackathon) => {
    // Navigate to hackathon details screen
    console.log('View details for:', hackathon.title);
    // navigation.navigate('HackathonDetails', { hackathon });
  };

  const toggleBookmark = (hackathonId) => {
    console.log('Toggle bookmark for:', hackathonId);
    // Handle bookmark toggle logic
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#4A90E2" barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.welcomeText}>Welcome James</Text>
          <TouchableOpacity style={styles.notificationButton}>
            <Text style={styles.notificationIcon}>🔔</Text>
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
              <Image 
                source={hackathon.image} 
                style={styles.hackathonImage}
                resizeMode="cover"
                onError={() => {
                  // Fallback if image fails to load
                  console.log('Image failed to load');
                }}
              />
              {/* Fallback colored rectangle if image doesn't exist */}
              <View style={styles.imageFallback}>
                <View style={styles.fallbackContent}>
                  <Text style={styles.fallbackText}>📊</Text>
                </View>
              </View>
              
              <TouchableOpacity 
                style={styles.bookmarkButton}
                onPress={() => toggleBookmark(hackathon.id)}
              >
                <Text style={styles.bookmarkIcon}>
                  {hackathon.isBookmarked ? '🔖' : '📋'}
                </Text>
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

// Enhanced RoleSelection component with judge selection effects
const EnhancedRoleSelection = ({ onRoleSelect }) => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [showJudgeEffect, setShowJudgeEffect] = useState(false);

  const roles = [
    {
      id: 'participant',
      title: 'Participant',
      color: '#E8F0FE',
      selectedColor: '#B3D9FF',
      textColor: '#1976D2',
      image: require('../../../assets/images/participate.png'),
    },
    {
      id: 'coordinator',
      title: 'Hackathon\nCoordinator',
      color: '#FFF3E0',
      selectedColor: '#FFD1A3',
      textColor: '#F57C00',
      image: require('../../../assets/images/coordinator.png'),
    },
    {
      id: 'judge',
      title: 'Judge',
      color: '#E3F2FD',
      selectedColor: '#BBDEFB',
      textColor: '#1565C0',
      image: require('../../../assets/images/judge.png'),
    },
  ];

  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId);
    
    // Special effect for judge selection
    if (roleId === 'judge') {
      setShowJudgeEffect(true);
      setTimeout(() => {
        setShowJudgeEffect(false);
      }, 1000);
    }
  };

  const handleContinue = () => {
    if (selectedRole) {
      onRoleSelect(selectedRole);
    }
  };

  const RoleCard = ({ role, isSelected, onPress }) => (
    <TouchableOpacity
      style={[
        styles.roleCard,
        {
          backgroundColor: isSelected ? role.selectedColor : role.color,
          transform: [
            { 
              scale: isSelected && role.id === 'judge' && showJudgeEffect ? 1.05 : 1 
            }
          ],
        },
        isSelected && role.id === 'judge' && showJudgeEffect && styles.judgeEffectCard,
      ]}
      onPress={() => onPress(role.id)}
      activeOpacity={0.7}
    >
      <View style={styles.roleContent}>
        <Text style={[styles.roleTitle, { color: role.textColor }]}>
          {role.title}
        </Text>
        <View style={styles.avatarContainer}>
          <Image 
            source={role.image} 
            style={styles.avatarImage}
            resizeMode="contain"
          />
        </View>
      </View>
      
      {/* Special effect overlay for judge */}
      {isSelected && role.id === 'judge' && showJudgeEffect && (
        <View style={styles.judgeEffectOverlay}>
          <Text style={styles.judgeEffectText}>⚖️</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.roleSelectionContainer}>
      <StatusBar backgroundColor="#F5F5F5" barStyle="dark-content" />
      
      <View style={styles.roleContent}>
        <Text style={styles.roleSelectionTitle}>
          Let's Get Started With{'\n'}Your Role!
        </Text>
        
        <View style={styles.rolesContainer}>
          {roles.map((role) => (
            <RoleCard
              key={role.id}
              role={role}
              isSelected={selectedRole === role.id}
              onPress={handleRoleSelect}
            />
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.continueButton,
            {
              backgroundColor: selectedRole ? '#FF6B35' : '#FFB380',
            },
          ]}
          onPress={handleContinue}
          disabled={!selectedRole}
          activeOpacity={0.8}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>

      {/* Screen indicator */}
      <View style={styles.screenIndicator}>
        {[0, 1, 2].map((index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor: index === 0 ? '#FF6B35' : '#E0E0E0',
              },
            ]}
          />
        ))}
      </View>
    </SafeAreaView>
  );
};

// Main App component that handles navigation between screens
const AppWithJudgeFlow = () => {
  const [currentScreen, setCurrentScreen] = useState('roleSelection'); // 'roleSelection' or 'judgeDashboard'
  const [selectedRole, setSelectedRole] = useState(null);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    if (role === 'judge') {
      // Navigate to judge dashboard
      setTimeout(() => {
        setCurrentScreen('judgeDashboard');
      }, 500);
    } else {
      // Handle other roles
      console.log('Selected role:', role);
      // Add navigation logic for other roles
    }
  };

  const handleBackToRoleSelection = () => {
    setCurrentScreen('roleSelection');
    setSelectedRole(null);
  };

  if (currentScreen === 'judgeDashboard') {
    return (
      <JudgeDashboard 
        navigation={{
          goBack: handleBackToRoleSelection,
          navigate: (screen, params) => {
            console.log('Navigate to:', screen, params);
          }
        }}
      />
    );
  }

  return (
    <EnhancedRoleSelection 
      onRoleSelect={handleRoleSelect}
    />
  );
};

const styles = StyleSheet.create({
  // Role Selection Styles
  roleSelectionContainer: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  roleContent: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 20,
  },
  roleSelectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 32,
  },
  rolesContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 20,
  },
  roleCard: {
    borderRadius: 16,
    padding: 20,
    minHeight: 120,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    position: 'relative',
  },
  judgeEffectCard: {
    elevation: 8,
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  roleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
  },
  avatarContainer: {
    marginLeft: 16,
  },
  avatarImage: {
    width: 100,
    height: 110,
    borderRadius: 3,
  },
  judgeEffectOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(21, 101, 192, 0.1)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  judgeEffectText: {
    fontSize: 40,
    opacity: 0.8,
  },
  continueButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  continueButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  screenIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 20,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  // Dashboard Styles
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
    fontSize: 24,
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
    fontSize: 20,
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
    position: 'relative',
    height: 200,
  },
  hackathonImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    zIndex: 1,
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
  fallbackText: {
    fontSize: 48,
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
    fontSize: 20,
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

export default AppWithJudgeFlow;