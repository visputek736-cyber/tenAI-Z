# Studio App APK Builder for Windows PowerShell
# Run this script to automatically setup and build your React Native app

param(
    [switch]$BuildOnly,
    [switch]$Install,
    [switch]$Watch,
    [switch]$Help
)

function Write-Header {
    Write-Host "==========================================" -ForegroundColor Blue
    Write-Host "      Studio Hackathon App Builder       " -ForegroundColor Blue
    Write-Host "==========================================" -ForegroundColor Blue
    Write-Host ""
}

function Write-Step {
    param($Message)
    Write-Host "[STEP] $Message" -ForegroundColor Green
}

function Write-Info {
    param($Message)
    Write-Host "[INFO] $Message" -ForegroundColor Blue
}

function Write-Warning {
    param($Message)
    Write-Host "[WARNING] $Message" -ForegroundColor Yellow
}

function Write-Error {
    param($Message)
    Write-Host "[ERROR] $Message" -ForegroundColor Red
}

function Test-Prerequisites {
    Write-Step "Checking prerequisites..."
    
    # Check Node.js
    try {
        $nodeVersion = node --version 2>$null
        Write-Info "✓ Node.js found: $nodeVersion"
    }
    catch {
        Write-Error "Node.js not found. Please install Node.js from https://nodejs.org/"
        exit 1
    }
    
    # Check npm
    try {
        $npmVersion = npm --version 2>$null
        Write-Info "✓ npm found: $npmVersion"
    }
    catch {
        Write-Error "npm not found. Please install npm"
        exit 1
    }
    
    # Check Java
    try {
        java -version 2>$null | Out-Null
        Write-Info "✓ Java found"
    }
    catch {
        Write-Warning "Java not found. Please install JDK 11"
        Write-Info "Download from: https://www.oracle.com/java/technologies/javase-jdk11-downloads.html"
    }
    
    # Check Android SDK
    if (-not $env:ANDROID_HOME) {
        Write-Warning "ANDROID_HOME not set. Please install Android Studio and set environment variables"
        Write-Info "Guide: https://reactnative.dev/docs/environment-setup"
    } else {
        Write-Info "✓ ANDROID_HOME found: $env:ANDROID_HOME"
    }
}

function New-Project {
    Write-Step "Creating React Native project..."
    
    if (Test-Path "StudioApp") {
        Write-Warning "StudioApp directory already exists. Removing..."
        Remove-Item -Recurse -Force "StudioApp"
    }
    
    npx react-native init StudioApp
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Failed to create React Native project"
        Read-Host "Press Enter to exit"
        exit 1
    }
    
    Set-Location StudioApp
    Write-Info "✓ React Native project created"
}

function Set-ProjectStructure {
    Write-Step "Setting up project structure..."
    
    New-Item -ItemType Directory -Force -Path "src\components\screens" | Out-Null
    New-Item -ItemType Directory -Force -Path "assets\images" | Out-Null
    
    Write-Info "✓ Directory structure created"
}

function New-AppFiles {
    Write-Step "Creating app files..."
    
    # Create simplified App.js
    $appContent = @"
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
} from 'react-native';
import OnboardingScreens from './src/components/screens/OnboardingScreens';
import RoleSelection from './src/components/screens/RoleSelection';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(1);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showRoleSelection, setShowRoleSelection] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);

  // Animation values
  const [logoSlideAnim] = useState(new Animated.Value(-100));
  const [welcomeBlinkAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    console.log('App started, currentScreen:', currentScreen);
    
    // Start logo animation immediately
    if (currentScreen === 1) {
      startLogoAnimation();
    }
    
    const timer1 = setTimeout(() => {
      console.log('Moving to welcome screen');
      setCurrentScreen(2);
    }, 3000);
    
    const timer2 = setTimeout(() => {
      console.log('Showing onboarding screens');
      setShowOnboarding(true);
    }, 5000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const startLogoAnimation = () => {
    Animated.timing(logoSlideAnim, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  // Show role selection screen after onboarding
  if (showRoleSelection) {
    return (
      <RoleSelection 
        onRoleSelect={(role) => {
          console.log('Role selected:', role);
          setSelectedRole(role);
          setShowRoleSelection(false);
          setCurrentScreen(3);
        }} 
      />
    );
  }

  // Show onboarding screens
  if (showOnboarding) {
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

  // Final completion screen
  if (currentScreen === 3) {
    return (
      <View style={styles.completionContainer}>
        <StatusBar backgroundColor="#F97316" barStyle="light-content" />
        <View style={styles.completionContent}>
          <Text style={styles.welcomeText}>Welcome to Studio!</Text>
          <Text style={styles.roleText}>Role: {selectedRole}</Text>
          <Text style={styles.subText}>Let's start your hackathon journey!</Text>
        </View>
      </View>
    );
  }

  // Welcome screen
  if (currentScreen === 2) {
    return (
      <View style={styles.orangeContainer}>
        <StatusBar backgroundColor="#F97316" barStyle="light-content" />
        <Animated.Text style={[styles.welcomeText, { opacity: welcomeBlinkAnim }]}>
          Welcome to Studio
        </Animated.Text>
      </View>
    );
  }

  // Logo screen
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#f5f5f5" barStyle="dark-content" />
      <Animated.View style={[styles.logoWrapper, { transform: [{ translateX: logoSlideAnim }] }]}>
        <Text style={styles.logoText}>Studio</Text>
        <Text style={styles.subLogoText}>Hackathon Platform</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  orangeContainer: {
    flex: 1,
    backgroundColor: '#F97316',
    justifyContent: 'center',
    alignItems: 'center',
  },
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
  logoWrapper: {
    alignItems: 'center',
  },
  logoText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#F97316',
    marginBottom: 8,
  },
  subLogoText: {
    fontSize: 16,
    color: '#666',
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
});
"@

    Set-Content -Path "App.js" -Value $appContent
    
    # Create OnboardingScreens.js
    $onboardingContent = @"
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

function OnboardingScreens({ onComplete }) {
  const [currentPage, setCurrentPage] = useState(0);

  const screens = [
    {
      title: "Explore Unlimited Hackathons",
      description: "Browse ongoing and upcoming hackathons that match your interests. Participate solo or with your team.",
      icon: "🚀"
    },
    {
      title: "Build & Compete With Your Team", 
      description: "Invite your teammates, form strong collaborations, and compete to solve real world problems.",
      icon: "🤝"
    },
    {
      title: "Track, Host and Evaluate",
      description: "From hosting events to judging student submissions, our platform empowers every role in the hackathon ecosystem.",
      icon: "📊"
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
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{currentScreen.icon}</Text>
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
  iconContainer: {
    marginBottom: 40,
  },
  icon: {
    fontSize: 80,
    textAlign: 'center',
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
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    minWidth: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: '#F97316',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default OnboardingScreens;
"@

    Set-Content -Path "src\components\screens\OnboardingScreens.js" -Value $onboardingContent
    
    # Create RoleSelection.js
    $roleSelectionContent = @"
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const RoleSelection = ({ onRoleSelect }) => {
  const [selectedRole, setSelectedRole] = useState(null);

  const roles = [
    {
      id: 'participant',
      title: 'Participant',
      color: '#E8F0FE',
      selectedColor: '#B3D9FF',
      textColor: '#1976D2',
      icon: '👨‍💻',
    },
    {
      id: 'coordinator',
      title: 'Hackathon\nCoordinator',
      color: '#FFF3E0',
      selectedColor: '#FFD1A3',
      textColor: '#F57C00',
      icon: '👩‍💼',
    },
    {
      id: 'judge',
      title: 'Judge',
      color: '#E3F2FD',
      selectedColor: '#BBDEFB',
      textColor: '#1565C0',
      icon: '⚖️',
    },
  ];

  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId);
  };

  const handleContinue = () => {
    if (selectedRole && onRoleSelect) {
      onRoleSelect(selectedRole);
    }
  };

  const RoleCard = ({ role, isSelected, onPress }) => (
    <TouchableOpacity
      style={[
        styles.roleCard,
        {
          backgroundColor: isSelected ? role.selectedColor : role.color,
        },
      ]}
      onPress={() => onPress(role.id)}
      activeOpacity={0.7}
    >
      <View style={styles.roleContent}>
        <Text style={[styles.roleTitle, { color: role.textColor }]}>
          {role.title}
        </Text>
        <View style={styles.iconContainer}>
          <Text style={styles.roleIcon}>{role.icon}</Text>
        </View>
      </View>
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
  iconContainer: {
    marginLeft: 16,
  },
  roleIcon: {
    fontSize: 40,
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
});

export default RoleSelection;
"@

    Set-Content -Path "src\components\screens\RoleSelection.js" -Value $roleSelectionContent
    
    Write-Info "✓ App files created"
}

function Set-AndroidConfig {
    Write-Step "Configuring Android settings..."
    
    # Update app name
    $stringsPath = "android\app\src\main\res\values\strings.xml"
    if (Test-Path $stringsPath) {
        (Get-Content $stringsPath) -replace '<string name="app_name">.*</string>', '<string name="app_name">Studio Hackathon</string>' | Set-Content $stringsPath
    }
    
    # Update package name in build.gradle
    $buildGradlePath = "android\app\build.gradle"
    if (Test-Path $buildGradlePath) {
        (Get-Content $buildGradlePath) -replace 'applicationId ".*"', 'applicationId "com.studioapp.hackathon"' | Set-Content $buildGradlePath
    }
    
    Write-Info "✓ Android configuration updated"
}

function Build-APK {
    Write-Step "Building APK..."
    
    # Install dependencies
    Write-Info "Installing npm dependencies..."
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Failed to install npm dependencies"
        Read-Host "Press Enter to exit"
        exit 1
    }
    
    # Navigate to android directory
    Set-Location android
    
    # Clean previous builds
    Write-Info "Cleaning previous builds..."
    .\gradlew clean
    
    # Build debug APK
    Write-Info "Building debug APK (this may take a few minutes)..."
    .\gradlew assembleDebug
    
    # Check if APK was built successfully
    if (Test-Path "app\build\outputs\apk\debug\app-debug.apk") {
        Write-Info "✅ APK built successfully!"
        
        # Copy to project root with timestamp
        $timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
        Copy-Item "app\build\outputs\apk\debug\app-debug.apk" "..\StudioApp_$timestamp.apk"
        
        Write-Info "📱 APK details:"
        Write-Info "   Location: $(Get-Location)\app\build\outputs\apk\debug\app-debug.apk"
        Write-Info "   Copy: $(Split-Path (Get-Location) -Parent)\StudioApp_$timestamp.apk"
        
        $apkSize = [math]::Round((Get-Item "app\build\outputs\apk\debug\app-debug.apk").Length / 1MB, 2)
        Write-Info "   Size: $apkSize MB"
        
        Write-Host ""
        Write-Info "🎉 Studio Hackathon App APK is ready!"
        Write-Host ""
        Write-Info "To install on your device:"
        Write-Info "1. Enable 'Unknown sources' in Android settings"
        Write-Info "2. Transfer APK to your phone"
        Write-Info "3. Tap APK file to install"
        Write-Host ""
        Write-Info "Or install via ADB:"
        Write-Info "adb install app\build\outputs\apk\debug\app-debug.apk"
        
    } else {
        Write-Error "❌ APK build failed!"
        Write-Error "Check the build logs above for errors"
        Read-Host "Press Enter to exit"
        exit 1
    }
    
    Set-Location ..
}

function Install-APKToDevice {
    Write-Step "Installing APK to connected device..."
    
    # Check if adb is available
    try {
        adb version | Out-Null
    }
    catch {
        Write-Warning "ADB not found. Please install Android SDK platform-tools"
        return
    }
    
    # Check for connected devices
    $devices = adb devices | Select-String "device$"
    
    if ($devices.Count -eq 0) {
        Write-Warning "No Android devices connected"
        Write-Info "Connect your device via USB and enable USB debugging"
        return
    }
    
    Write-Info "Installing APK to connected device..."
    
    # Find the latest APK file
    $latestApk = Get-ChildItem "StudioApp_*.apk" | Sort-Object LastWriteTime -Descending | Select-Object -First 1
    
    if ($latestApk) {
        adb install -r $latestApk.Name
        if ($LASTEXITCODE -eq 0) {
            Write-Info "✅ APK installed successfully!"
        } else {
            Write-Error "❌ APK installation failed!"
        }
    } else {
        Write-Error "No APK file found to install"
    }
}

function New-WatchScript {
    Write-Step "Creating development watch script..."
    
    $watchContent = @"
@echo off
echo 👀 Watching for changes in Studio App...
echo Note: This is a basic version. For full file watching, consider using a Node.js script.
echo.

:watch_loop
echo Checking for changes... Press Ctrl+C to stop
timeout /t 10 /nobreak >nul
echo Building APK...
cd android
call gradlew assembleDebug

if exist "app\build\outputs\apk\debug\app-debug.apk" (
    for /f "tokens=1-4 delims=/ " %%i in ('date /t') do set mydate=%%k%%j%%l
    for /f "tokens=1-2 delims=/: " %%h in ('time /t') do set mytime=%%h%%i
    set timestamp=%mydate%_%mytime%
    copy "app\build\outputs\apk\debug\app-debug.apk" "..\StudioApp_%timestamp%.apk"
    echo ✅ APK rebuilt: StudioApp_%timestamp%.apk
    
    rem Install if device connected
    adb devices | find "device" >nul
    if %errorlevel% equ 0 (
        echo 📱 Installing to connected device...
        adb install -r "app\build\outputs\apk\debug\app-debug.apk"
    )
)
cd ..
echo 👀 Watching for more changes...
goto watch_loop
"@

    Set-Content -Path "watch-and-build.bat" -Value $watchContent
    Write-Info "✅ Watch script created: watch-and-build.bat"
}

function Show-Usage {
    Write-Host "Usage: .\setup-studio-app.ps1 [OPTIONS]"
    Write-Host ""
    Write-Host "Options:"
    Write-Host "  -BuildOnly     Only build APK (skip project creation)"
    Write-Host "  -Install       Install APK after building"
    Write-Host "  -Watch         Create watch script for development"
    Write-Host "  -Help          Show this help message"
    Write-Host ""
    Write-Host "Examples:"
    Write-Host "  .\setup-studio-app.ps1                    # Full setup and build"
    Write-Host "  .\setup-studio-app.ps1 -BuildOnly         # Build existing project"
    Write-Host "  .\setup-studio-app.ps1 -Install           # Build and install APK"
}

# Main execution
Write-Header

if ($Help) {
    Show-Usage
    exit 0
}

if (-not $BuildOnly) {
    Test-Prerequisites
    New-Project
    Set-ProjectStructure
    New-AppFiles
    Set-AndroidConfig
} else {
    if (-not (Test-Path "StudioApp")) {
        Write-Error "StudioApp directory not found. Run without -BuildOnly first."
        Read-Host "Press Enter to exit"
        exit 1
    }
    Set-Location StudioApp
}

Build-APK

if ($Install) {
    Install-APKToDevice
}

if ($Watch) {
    New-WatchScript
}

Write-Host ""
Write-Info "🎉 Setup complete! Your Studio Hackathon App is ready."
Write-Host ""
Write-Info "Next steps:"
Write-Info "1. Test the APK on your device"
Write-Info "2. Add your custom images to assets\images\"
Write-Info "3. Customize the code in App.js and components"
Write-Info "4. Use 'watch-and-build.bat' for development"
Write-Host ""
Write-Info "Happy coding! 🚀"

Read-Host "Press Enter to exit"