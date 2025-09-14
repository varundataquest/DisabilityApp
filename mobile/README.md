# AccessiMap Mobile App

## 📱 React Native Mobile Application

AccessiMap mobile app provides on-the-go accessibility mapping with offline capabilities and native mobile features.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- React Native CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)
- Expo CLI (optional, for easier development)

### Installation

1. **Install dependencies**
```bash
cd mobile
npm install
```

2. **iOS Setup**
```bash
cd ios
pod install
cd ..
```

3. **Start development server**
```bash
# For iOS
npm run ios

# For Android
npm run android

# For Expo (easier development)
npm run expo
```

## 🎯 Key Features

### Core Functionality
- **Interactive Maps**: Native map integration with accessibility markers
- **Offline Support**: Download maps and location data for offline use
- **GPS Navigation**: Turn-by-turn directions with accessibility considerations
- **Voice Navigation**: Audio guidance for visually impaired users
- **Camera Integration**: Take photos of accessibility features
- **Push Notifications**: Real-time accessibility updates

### Accessibility Features
- **VoiceOver Support**: Full screen reader compatibility
- **Large Text Support**: Dynamic text sizing
- **High Contrast Mode**: Enhanced visibility options
- **Reduced Motion**: Respects user motion preferences
- **Voice Commands**: Hands-free operation
- **Haptic Feedback**: Tactile responses for interactions

### Mobile-Specific Features
- **Location Services**: GPS-based location detection
- **Background Sync**: Updates when app is in background
- **Share Integration**: Easy sharing of locations and reviews
- **Offline Maps**: Download maps for offline use
- **Quick Actions**: iOS/Android quick action shortcuts

## 🏗️ Project Structure

```
mobile/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # Screen components
│   ├── navigation/         # Navigation configuration
│   ├── services/           # API and data services
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   ├── types/              # TypeScript type definitions
│   └── constants/          # App constants
├── assets/                 # Images, fonts, and other assets
├── ios/                   # iOS-specific code
├── android/               # Android-specific code
└── package.json
```

## 📱 Screens

### Main Screens
- **MapScreen**: Interactive map with accessibility markers
- **ListScreen**: List view of accessible locations
- **DetailScreen**: Detailed location information
- **SearchScreen**: Search and filter functionality
- **ProfileScreen**: User profile and settings

### Secondary Screens
- **LoginScreen**: User authentication
- **RegisterScreen**: User registration
- **ReviewScreen**: Add/edit location reviews
- **SettingsScreen**: App preferences and accessibility options
- **OfflineScreen**: Manage offline content

## 🎨 UI Components

### Accessibility Components
- **AccessibleButton**: Button with accessibility features
- **AccessibleText**: Text with dynamic sizing support
- **AccessibleImage**: Image with alt text and descriptions
- **AccessibleInput**: Input with proper labeling
- **AccessibleCard**: Card component with accessibility features

### Map Components
- **MapView**: Main map component with accessibility markers
- **LocationMarker**: Custom marker for accessible locations
- **RouteDisplay**: Route visualization with accessibility info
- **MapControls**: Map control buttons and overlays

### Navigation Components
- **BottomTabNavigator**: Main app navigation
- **StackNavigator**: Screen navigation
- **DrawerNavigator**: Side menu navigation

## 🔧 Configuration

### Environment Variables
```bash
# API Configuration
REACT_APP_API_URL=https://api.accessimap.com
REACT_APP_MAPBOX_TOKEN=your_mapbox_token

# App Configuration
REACT_APP_APP_NAME=AccessiMap
REACT_APP_VERSION=1.0.0
```

### Platform-Specific Configuration

#### iOS (ios/AccessiMap/Info.plist)
```xml
<key>NSLocationWhenInUseUsageDescription</key>
<string>AccessiMap needs location access to show nearby accessible locations</string>
<key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
<string>AccessiMap needs location access for navigation and background updates</string>
<key>NSCameraUsageDescription</key>
<string>AccessiMap needs camera access to take photos of accessibility features</string>
```

#### Android (android/app/src/main/AndroidManifest.xml)
```xml
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
```

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### Integration Tests
```bash
npm run test:integration
```

### E2E Tests
```bash
npm run test:e2e
```

### Accessibility Testing
```bash
npm run test:a11y
```

## 📦 Building for Production

### iOS
```bash
# Build for iOS
npm run build:ios

# Archive for App Store
npm run archive:ios
```

### Android
```bash
# Build APK
npm run build:android

# Build AAB for Play Store
npm run build:android:aab
```

## 🚀 Deployment

### App Store (iOS)
1. Build and archive the app
2. Upload to App Store Connect
3. Submit for review
4. Release to App Store

### Google Play Store (Android)
1. Build AAB file
2. Upload to Google Play Console
3. Submit for review
4. Release to Play Store

## 🔒 Security Considerations

- **API Key Protection**: Store sensitive keys securely
- **Certificate Pinning**: Implement SSL pinning for API calls
- **Biometric Authentication**: Support Face ID/Touch ID
- **Data Encryption**: Encrypt sensitive user data
- **Secure Storage**: Use secure storage for tokens and credentials

## ♿ Accessibility Guidelines

### iOS Accessibility
- Support VoiceOver navigation
- Implement proper accessibility labels
- Use accessibility traits correctly
- Support Dynamic Type
- Implement accessibility actions

### Android Accessibility
- Support TalkBack navigation
- Implement proper content descriptions
- Use accessibility roles correctly
- Support large text
- Implement accessibility actions

## 📊 Performance Optimization

### Image Optimization
- Use appropriate image formats (WebP, HEIC)
- Implement lazy loading
- Compress images for mobile
- Use placeholder images

### Memory Management
- Implement proper cleanup
- Use React.memo for expensive components
- Optimize re-renders
- Monitor memory usage

### Network Optimization
- Implement request caching
- Use offline-first approach
- Compress API responses
- Implement retry logic

## 🐛 Debugging

### React Native Debugger
- Install React Native Debugger
- Connect to Metro bundler
- Debug JavaScript code
- Inspect network requests

### Flipper Integration
- Install Flipper
- Connect to device/simulator
- Debug native code
- Monitor performance

## 📈 Analytics and Monitoring

### Crash Reporting
- Integrate Crashlytics
- Monitor app crashes
- Track error rates
- Get crash reports

### User Analytics
- Track user engagement
- Monitor feature usage
- Analyze user behavior
- A/B test features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure accessibility compliance
6. Submit a pull request

## 📚 Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [iOS Accessibility Guidelines](https://developer.apple.com/accessibility/)
- [Android Accessibility Guidelines](https://developer.android.com/guide/topics/ui/accessibility)
- [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)
