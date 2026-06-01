# ExamFactor LMS Mobile App

A comprehensive React Native educational platform for students preparing for competitive exams in India. This Learning Management System (LMS) provides diagnostic assessments, practice tests, course purchases, progress tracking, and gamification features.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [App Flow](#app-flow)
- [API Integration](#api-integration)
- [Scripts](#scripts)

---

## Overview

ExamFactor is a mobile learning platform that helps students:
- Take diagnostic and practice assessments
- Purchase educational courses and products
- Track learning progress through detailed reports
- Earn coins through gamification
- Access scholarship tests
- Compete on leaderboards

---

## Features

### Authentication & Onboarding
- OTP-based phone authentication
- Goal/Category selection (exam type)
- Token-based session management with refresh token support

### Learning Journeys

#### 1. NEO Journey (Personalized Learning Path)
- Diagnostic assessment to evaluate student level
- Personalized practice recommendations
- Progress tracking with insights

#### 2. Assessment Journey
- Browse available assessments
- Take timed tests with countdown
- Submit assessments and view solutions
- Detailed performance reports

#### 3. Chapter-Wise Preparation
- Subject-wise chapter listing
- Chapter-specific practice tests
- Progress tracking per chapter

### Reports & Analytics
- Overall performance reports
- Chapter-wise analytics
- Topic-wise breakdown tables
- Leaderboard rankings
- Comparative analysis with peers

### Payment & E-commerce
- Browse courses and products
- Apply coupon codes
- Razorpay payment gateway integration
- Purchase history

### Gamification
- Coin earning system
- Coin history and redemption
- Scholarship tests with rewards
- Achievement sharing

### Additional Features
- Bookmark questions for later review
- Stories (Instagram-like feature)
- Blogs and testimonials
- Push notifications
- Referral program
- Social proof notifications

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React Native 0.73.5 |
| Language | JavaScript / TypeScript |
| State Management | Redux Toolkit + Redux Persist |
| Navigation | React Navigation v6 (Stack + Drawer + Bottom Tabs) |
| HTTP Client | Axios |
| Storage | MMKV (fast key-value storage) + AsyncStorage |
| Authentication | JWT tokens |
| UI Components | React Native Paper, React Native Elements |
| Charts | React Native Chart Kit, D3 Shape |
| Payments | Razorpay |
| Analytics | Firebase Analytics |
| Engagement | WebEngage |

---

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Modal/           # Assessment modal, Terms modal
│   ├── CustomBottomSheet/ # 20+ bottom sheets for various actions
│   ├── Carousel/        # Subject, testimonial, blog carousels
│   ├── Charts/          # Progress charts
│   ├── Header/          # Navigation headers
│   └── ...
├── screens/             # App screens organized by feature
│   ├── LoginFlow/       # Authentication screens
│   ├── SaptarshiLoginFlow/ # OTP-based login
│   ├── Home/            # Dashboard, insights, coins
│   ├── NEOJourney/      # Diagnostic and practice
│   ├── AssessmentJourney/ # Test taking flow
│   ├── ChapterWiseJourney/ # Chapter-based learning
│   ├── PaymentJourney/  # Checkout and payment
│   ├── Report/          # Analytics and leaderboards
│   ├── Profile/         # User settings
│   └── Startup/         # App initialization
├── navigators/          # Navigation configuration
│   ├── Application.jsx  # Root navigator
│   ├── AuthorizecStack.jsx # Logged-in user navigation
│   ├── UnauthorizedStack.jsx # Guest navigation
│   └── TabNavigator/    # Bottom tab configuration
├── services/            # API service functions
│   ├── axios.config.js  # Axios instance
│   ├── loginService.js  # Authentication APIs
│   ├── studentService.js # Student data APIs
│   ├── assessmentService.js # Assessment APIs
│   ├── productService.js # Product APIs
│   └── ...
├── store/               # Redux store configuration
│   ├── index.ts         # Store setup with persistence
│   └── */index.js       # Individual slice reducers
├── theme/               # Theming and styling
│   ├── themes/          # Dark/light themes
│   ├── components/      # Styled components
│   └── assets/          # Images and base64 assets
├── translations/        # i18n localization
│   └── resources/       # en, fr translations
├── utils/               # Utility functions
└── environment/         # Environment configuration
    └── Environment.js   # API URLs and endpoints
```

---

## Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 10
- React Native development environment setup
- Android Studio / Xcode

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd mobile-app-rn

# Install dependencies
yarn install

# For iOS, install pods
cd ios && pod install && cd ..
```

### Running the App

```bash
# Start Metro bundler
yarn start

# Run on Android
yarn android

# Run on iOS
yarn ios
```

### Environment Configuration

The app uses production configuration by default. To switch environments, edit `src/environment/Environment.js`:

```javascript
// Development
export const rootApiUrl = 'https://api.dev.examfactor.co';
export const host = 'api.dev.examfactor.co';

// Production (default)
export const rootApiUrl = 'https://api.examfactor.com/';
export const host = 'api.examfactor.co';

// UAT
export const rootApiUrl = 'https://api.uat.theexamfactor.com/';
export const host = 'api.uat.theexamfactor.co';
```

---

## App Flow

### 1. App Launch (`Startup.jsx`)
```
Splash Screen → Check Token → Check Goals → Navigate
```
- Has token + goals → **Authorized Stack**
- Has token only → **Category Selection**
- No token → **Unauthorized Stack**

### 2. Authentication Flow
```
Logo Screen → Splash/Onboarding → Login (OTP) → Category Selection
```

### 3. Main App Flow (Authorized)
```
Bottom Tab Navigator
├── Home (Dashboard)
├── Assessments
├── Practice
├── Reports
└── Profile
```

### 4. Assessment Flow
```
Landing Assessment → Instructions → Countdown → 
Take Test → Submit → Success → Solution/Report
```

### 5. Payment Flow
```
Product Details → Pay Now → Apply Coupon → 
Payment Gateway (Razorpay) → Payment Complete
```

---

## API Integration

The app connects to ExamFactor's microservices architecture:

| Service | Endpoint | Purpose |
|---------|----------|---------|
| Student Service | `/student-service` | User data, assessments, reports |
| Assessment Service | `/assessment-service` | Test questions, submissions |
| Product Service | `/product-service` | Courses and products |
| Order Service | `/order-service` | Payments and orders |
| Coupon Service | `/coupon-service` | Discount codes |
| Story Service | `/story-service` | Social stories |
| Carousel Service | `/carousel-service` | Banners and promotions |

Base URL: `https://api.examfactor.com/`

---

## Scripts

| Script | Description |
|--------|-------------|
| `yarn android` | Run on Android device/emulator |
| `yarn ios` | Run on iOS simulator |
| `yarn start` | Start Metro bundler |
| `yarn test` | Run Jest tests |
| `yarn lint` | Run ESLint |
| `yarn format` | Run Prettier |
| `yarn type-check` | Run TypeScript compiler |
| `yarn pod-install` | Install iOS pods (New Architecture) |

---

## State Management

The app uses Redux Toolkit with persistence:

- **Theme**: Dark/light mode preferences
- **Assessment Data**: Current test state
- **Product Data**: Available courses
- **My Goal Data**: Selected exam goals
- **Purchased Products**: User's courses
- **Coin Store**: Gamification currency
- **Profile Details**: User information

Storage: MMKV for fast local storage

---

## Key Dependencies

- `@reduxjs/toolkit` - State management
- `@react-navigation/*` - Navigation
- `react-native-paper` - Material Design components
- `react-native-reanimated` - Animations
- `react-native-svg` - SVG graphics
- `react-native-chart-kit` - Charts
- `react-native-razorpay` - Payments
- `@react-native-firebase/*` - Analytics
- `react-native-webengage` - Push notifications

---

## Version

Current Version: **1.0.35**

---

## TODO

```bash
git rm --cached -r .  # Remove every file from git's index
git reset --hard      # Rewrite git's index to pick up all the new line endings
```

---

## License

Private - All rights reserved.
