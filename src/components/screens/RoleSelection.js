import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  Image,
  Animated,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const RoleSelection = ({ onRoleSelect }) => {  // Accept onRoleSelect prop from App.js
  const [selectedRole, setSelectedRole] = useState(null);
  const [showJudgeEffect, setShowJudgeEffect] = useState(false);

  const roles = [
    {
      id: 'participant',
      title: 'Participant',
      color: '#E8F0FE',
      selectedColor: '#B3D9FF',
      textColor: '#1976D2',
      image: require("../../../assets/images/participate.png"),
    },
    {
      id: 'coordinator',
      title: 'Hackathon\nCoordinator',
      color: '#FFF3E0',
      selectedColor: '#FFD1A3',
      textColor: '#F57C00',
      image: require("../../../assets/images/coordinator.png"),
    },
    {
      id: 'judge',
      title: 'Judge',
      color: '#E3F2FD',
      selectedColor: '#BBDEFB',
      textColor: '#1565C0',
      image: require("../../../assets/images/judge.png"),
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
    if (selectedRole && onRoleSelect) {
      // Call the parent's onRoleSelect function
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
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Let's Get Started With{'\n'}Your Role!</Text>
        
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 20,
  },
  title: {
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
});

export default RoleSelection;