import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';

function OnboardingScreens({ onComplete }) {
  const [currentPage, setCurrentPage] = useState(0);

  const screens = [
    {
      title: "Explore Unlimited Hackathons",
      description: "Browse ongoing and upcoming hackathons that match your interests. Participate solo or with your team.",
      // Option 1: If images are in assets folder at project root
      image: require('../../../assets/images/image.png'),
      
      // Option 2: If using remote URLs (uncomment and use instead)
      // image: { uri: 'https://your-domain.com/onboarding1.png' },
      
      // Option 3: If no custom images yet, fallback to emoji
      // icon: "👥"
    },
    {
      title: "Build & Compete With Your Team", 
      description: "Invite your teammates, form strong collaborations, and compete to solve real world problems.",
      image: require('../../../assets/images/page.png'),
      // image: { uri: 'https://your-domain.com/logo.png' },
      // icon: "🤝"
    },
    {
      title: "Track, Host and Evaluate",
      description: "From hosting events to judging student submissions, our platform empowers every role in the hackathon ecosystem.",
      image: require('../../../assets/images/image 1.png'),
      // image: { uri: 'https://your-domain.com/image 1.png' },
      // icon: "📊"
    }
  ];

  const handleNext = () => {
    if (currentPage < screens.length - 1) {
      setCurrentPage(currentPage + 1);
    } else {
      if (onComplete) {
        onComplete();
      }
    }
  };

  const handleBack = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleSkip = () => {
    if (onComplete) {
      onComplete();
    }
  };

  const currentScreen = screens[currentPage];
  const isLastPage = currentPage === screens.length - 1;
  const isFirstPage = currentPage === 0;

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#F97316" barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.studioTitle}>Studio</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.imageContainer}>
          <Image 
            source={currentScreen.image}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>{currentScreen.title}</Text>
          <Text style={styles.description}>{currentScreen.description}</Text>
        </View>

        <View style={styles.indicatorContainer}>
          {screens.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                index === currentPage ? styles.activeIndicator : styles.inactiveIndicator
              ]}
            />
          ))}
        </View>
      </View>

      <View style={styles.bottomNav}>
        <View style={styles.leftButton}>
          {isFirstPage ? (
            <TouchableOpacity onPress={handleSkip}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={handleBack}>
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>
            {isLastPage ? "Get Started" : ">"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F97316',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    alignItems: 'center',
  },
  studioTitle: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  image: {
    width: 224,
    height: 300,
    alignItems: 'center',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 32,
  },
  description: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 20,
    opacity: 0.9,
    maxWidth: 300,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeIndicator: {
    backgroundColor: '#FFFFFF',
    width: 24,
  },
  inactiveIndicator: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 50,
  },
  leftButton: {
    flex: 1,
  },
  skipText: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  backText: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  nextButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 5,
    paddingHorizontal: 20,
    borderRadius: 40,
    minWidth: 5,
    alignItems: 'center',
    justifyContent: 'centre',
  },
  nextButtonText: {
    color: '#F97316',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default OnboardingScreens;