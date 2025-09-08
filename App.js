import { evaluationAPI } from './src/api/evaluationAPI';
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Image,
  Animated,
  Dimensions,
} from 'react-native';
import OnboardingScreens from './src/components/screens/OnboardingScreens';
import RoleSelection from "./src/components/screens/RoleSelection";

import JudgeDashboard from './src/components/screens/JudgeDashboard'; // New component

const { width, height } = Dimensions.get('window');

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(1);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showRoleSelection, setShowRoleSelection] = useState(false);
  const [showJudgeDashboard, setShowJudgeDashboard] = useState(false); // New state
  const [selectedRole, setSelectedRole] = useState(null);

  // Animation values (keeping your existing animations)
  const [logoSlideAnim] = useState(new Animated.Value(-100));
  const [tenTextAnim] = useState(new Animated.Value(-50));
  const [aiTextAnim] = useState(new Animated.Value(50));
  const [triangleGlowAnim] = useState(new Animated.Value(0));
  const [trianglePulseAnim] = useState(new Animated.Value(1));
  const [studioSlideAnim] = useState(new Animated.Value(50));
  const [radialGlowAnim] = useState(new Animated.Value(0));
  const [welcomeBlinkAnim] = useState(new Animated.Value(1));
  const [finalPulseAnim] = useState(new Animated.Value(0.8));

  useEffect(() => {
    console.log('App started, currentScreen:', currentScreen);
    
    // Start logo animation immediately
    if (currentScreen === 1) {
      startLogoAnimation();
    }
    
    const timer1 = setTimeout(() => {
      console.log('Moving to screen 2');
      setCurrentScreen(2);
      startTrianglePulse();
    }, 2000);
    
    const timer2 = setTimeout(() => {
      console.log('Moving to screen 3');
      setCurrentScreen(3);
      startStudioAnimation();
    }, 4000);
    
    const timer3 = setTimeout(() => {
      console.log('Moving to screen 4');
      setCurrentScreen(4);
      startRadialGlow();
    }, 6000);
    
    const timer4 = setTimeout(() => {
      console.log('Moving to screen 5');
      setCurrentScreen(5);
      startWelcomeBlink();
    }, 8000);
    
    const timer5 = setTimeout(() => {
      console.log('Moving to screen 6');
      setCurrentScreen(6);
      startFinalPulse();
    }, 10000);
    
    const timer6 = setTimeout(() => {
      console.log('Showing onboarding screens');
      setShowOnboarding(true);
    }, 12000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
      clearTimeout(timer6);
    };
  }, []);

  // Your existing animation functions
  const startLogoAnimation = () => {
    Animated.parallel([
      Animated.timing(logoSlideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(500),
        Animated.timing(tenTextAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      Animated.sequence([
        Animated.delay(800),
        Animated.timing(aiTextAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      Animated.loop(
        Animated.sequence([
          Animated.timing(triangleGlowAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: false,
          }),
          Animated.timing(triangleGlowAnim, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: false,
          }),
        ])
      ),
    ]).start();
  };

  const startTrianglePulse = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(trianglePulseAnim, {
          toValue: 1.2,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(trianglePulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const startStudioAnimation = () => {
    Animated.timing(studioSlideAnim, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }).start();
  };

  const startRadialGlow = () => {
    Animated.timing(radialGlowAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start();
  };

  const startWelcomeBlink = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(welcomeBlinkAnim, {
          toValue: 0.3,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(welcomeBlinkAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const startFinalPulse = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(finalPulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(finalPulseAnim, {
          toValue: 0.8,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  // Show judge dashboard if judge role is selected
  if (showJudgeDashboard) {
    console.log('Rendering JudgeDashboard component');
    return (
      <JudgeDashboard 
        navigation={{
          goBack: () => {
            setShowJudgeDashboard(false);
            setShowRoleSelection(true);
            setSelectedRole(null);
          },
          navigate: (screen, params) => {
            console.log('Navigate to:', screen, params);
            // Add navigation logic for hackathon details screen here
          }
        }}
      />
    );
  }

  // Show role selection screen after onboarding
  if (showRoleSelection) {
    console.log('Rendering RoleSelection component');
    return (
      <RoleSelection 
        onRoleSelect={(role) => {
          console.log('Role selected:', role);
          setSelectedRole(role);
          setShowRoleSelection(false);
          
          // Navigate based on selected role
          if (role === 'judge') {
            setShowJudgeDashboard(true);
          } else {
            // For other roles, go to completion screen
            setCurrentScreen(8);
          }
        }} 
      />
    );
  }

  // Show onboarding screens after splash/welcome screens
  if (showOnboarding) {
    console.log('Rendering OnboardingScreens component');
    return (
      <OnboardingScreens 
        onComplete={() => {
          console.log('Onboarding completed');
          setShowOnboarding(false);
          setShowRoleSelection(true);
        }} 
      />
    );
  }

  // Final completion screen for non-judge roles
  if (currentScreen === 8) {
    return (
      <View style={styles.completionContainer}>
        <StatusBar backgroundColor="#F97316" barStyle="light-content" />
        <Animated.View style={[styles.completionContent, { opacity: welcomeBlinkAnim }]}>
          <Text style={styles.welcomeText}>Welcome!</Text>
          <Text style={styles.roleText}>You selected: {selectedRole}</Text>
          <Text style={styles.subText}>Let's get started with Studio!</Text>
        </Animated.View>
      </View>
    );
  }

  console.log('Rendering screen:', currentScreen);

  // Your existing splash screens (keeping all of them unchanged)
  
  // Splash Screen 1 - TenAI's Logo with animations
  if (currentScreen === 1) {
    const glowIntensity = triangleGlowAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 20],
    });

    return (
      <View style={styles.container}>
        <StatusBar backgroundColor="#f5f5f5" barStyle="dark-content" />
        <Animated.View style={[styles.logoWrapper, { transform: [{ translateX: logoSlideAnim }] }]}>
          <Image 
            source={require('./assets/images/Frame 113.png')} 
            style={styles.logoImage}
            resizeMode="contain"
            onError={(error) => {
              console.log('Logo image load error, using fallback');
            }}
          />
          
          <View style={styles.animatedLogoOverlay}>
            <Animated.Text style={[styles.tenText, { transform: [{ translateX: tenTextAnim }] }]}>
              
            </Animated.Text>
            <Animated.View />
            <Animated.Text style={[styles.aiText, { transform: [{ translateX: aiTextAnim }] }]}>
              
            </Animated.Text>
          </View>
        </Animated.View>
      </View>
    );
  }

  // Splash Screen 2 - Triangle Icon Only with pulse
  if (currentScreen === 2) {
    return (
      <View style={styles.container}>
        <StatusBar backgroundColor="#f5f5f5" barStyle="dark-content" />
        <Animated.View style={{ transform: [{ scale: trianglePulseAnim }] }}>
          <Image 
            source={require('./assets/images/image 30.png')} 
            style={styles.iconLarge}
            resizeMode="contain"
            onError={(error) => {
              console.log('Icon image load error, using fallback');
            }}
          />
          <Animated.View style={[styles.fallbackIcon, { transform: [{ scale: trianglePulseAnim }] }]}>
            <View style={styles.triangleLarge}></View>
          </Animated.View>
        </Animated.View>
      </View>
    );
  }

  // Splash Screen 3 - Studio with slide animation
  if (currentScreen === 3) {
    return (
      <View style={styles.container}>
        <StatusBar backgroundColor="#f5f5f5" barStyle="dark-content" />
        <Animated.View style={[styles.studioContainer, { transform: [{ translateY: studioSlideAnim }] }]}>
          <Image 
            source={require('./assets/images/image 30.png')} 
            style={styles.iconMedium}
            resizeMode="contain"
            onError={(error) => {
              console.log('Icon image load error, using fallback');
            }}
          />
          <View style={styles.fallbackIconMedium}>
            <View style={styles.triangleMedium}></View>
          </View>
          <Text style={styles.studioText}>Studio</Text>
        </Animated.View>
      </View>
    );
  }

  // Welcome Screen 1 - Orange with radial glow from center (UPDATED)
  if (currentScreen === 4) {
    const scale = radialGlowAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 4],
    });

    const opacity = radialGlowAnim.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0, 0.8, 0.3],
    });

    return (
      <View style={styles.orangeContainer}>
        <StatusBar backgroundColor="#F97316" barStyle="light-content" />
        <Animated.View 
          style={[
            styles.radialGlow,
            {
              transform: [{ scale }],
              opacity: opacity,
            }
          ]}
        />
      </View>
    );
  }

  // Welcome Screen 2 - Orange with "Welcome" text blinking
  if (currentScreen === 5) {
    return (
      <View style={styles.orangeContainer}>
        <StatusBar backgroundColor="#F97316" barStyle="light-content" />
        <Animated.Text style={[styles.welcomeText, { opacity: welcomeBlinkAnim }]}>
          Welcome
        </Animated.Text>
      </View>
    );
  }

  // Welcome Screen 3 - Final orange screen with gentle pulse
  return (
    <Animated.View style={[styles.orangeContainer, { opacity: finalPulseAnim }]}>
      <StatusBar backgroundColor="#F97316" barStyle="light-content" />
    </Animated.View>
  );
}

// Your existing styles with updated radialGlow
const styles = StyleSheet.create({
  // Gray splash screens
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  // Orange welcome screens
  orangeContainer: {
    flex: 1,
    backgroundColor: '#F97316',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Completion screen
  completionContainer: {
    flex: 1,
    backgroundColor: '#F97316',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  completionContent: {
    alignItems: 'center',
  },

  // Logo and animation styles
  logoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  logoImage: {
    width: 200,
    height: 60,
  },

  animatedLogoOverlay: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconLarge: {
    width: 80,
    height: 80,
  },

  iconMedium: {
    width: 60,
    height: 60,
    marginRight: 16,
  },
  
  // Fallback styles
  fallbackIcon: {
    position: 'absolute',
    opacity: 0,
  },

  fallbackIconMedium: {
    position: 'absolute',
    opacity: 0,
  },
  
  // Text styles
  tenText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6B46C1',
    marginRight: 4,
  },

  aiText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6B46C1',
    marginLeft: 4,
  },

  studioText: {
    fontSize: 28,
    fontWeight: '600',
    color: '#F97316',
  },

  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  roleText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 16,
    textTransform: 'capitalize',
  },

  subText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 8,
    opacity: 0.9,
  },
  
  // Triangle shapes and animations
  triangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 16,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#F97316',
    transform: [{ rotate: '180deg' }],
    marginHorizontal: 2,
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
  },

  triangleLarge: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderLeftWidth: 25,
    borderRightWidth: 25,
    borderBottomWidth: 40,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#F97316',
    transform: [{ rotate: '180deg' }],
  },

  triangleMedium: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderLeftWidth: 20,
    borderRightWidth: 20,
    borderBottomWidth: 32,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#F97316',
    transform: [{ rotate: '180deg' }],
    marginRight: 12,
  },

  studioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Updated Radial glow effect
  radialGlow: {
    position: 'absolute',
    width: Math.min(width, height) * 0.3,
    height: Math.min(width, height) * 0.3,
    borderRadius: Math.min(width, height) * 0.15,
    backgroundColor: '#FF8C42',
    top: '50%',
    left: '50%',
    marginTop: -(Math.min(width, height) * 0.15),
    marginLeft: -(Math.min(width, height) * 0.15),
  },
  
});

// Add this function inside your App component
const testBackendConnection = async () => {
  console.log('🚀 Starting backend test...');
  
  try {
    const result = await evaluationAPI.getTeams();
    
    if (result.success && result.data) {
      console.log('✅ SUCCESS! Backend connected');
      console.log(`📋 Found ${result.data.length} teams:`);
      result.data.forEach((team, index) => {
        console.log(`${index + 1}. ${team.name} - ${team.members} members`);
        console.log(`   Project: ${team.project}`);
      });
    } else {
      console.log('❌ Backend responded but no data found');
    }
  } catch (error) {
    console.log('❌ Cannot connect to backend:', error);
  }
};

// Add this useEffect to run the test when app starts
useEffect(() => {
  testBackendConnection();
}, []);