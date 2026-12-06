# 🐾 PawPal – Pet Care Mobile Application

PawPal is a pet care mobile application developed using React Native and Expo. The application provides pet owners with a simple and organized way to manage their pets' information, daily care activities, and health records.

The project focuses on providing an easy-to-use mobile interface with essential pet management features.

## 📱 Project Overview

Pet owners often need to manage different aspects of their pets' daily routines, including feeding schedules, grooming activities, and health information.

PawPal brings these features together in one mobile application, allowing users to organize and access their pets' information conveniently.

## ✨ Features

### 1. User Authentication
- Login screen
- User registration screen
- Basic form validation
- Navigation between login and registration

### 2. Pet Management
- View registered pets on the dashboard
- Add a new pet
- Select pet type (Dog, Cat, or Other)
- Enter pet information:
  - Pet name
  - Breed
  - Age
  - Gender
  - Weight
- View individual pet profiles

### 3. Care Schedule
- Create new care schedules
- Select a pet
- Choose activity type:
  - Feeding
  - Grooming
- Enter date and time
- Select frequency:
  - Daily
  - Weekly
  - Once
- Form validation and confirmation messages

### 4. Health Records
- View pet health records
- Add new health records
- View individual health record details
- Manage vaccination and health information

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and testing environment |
| TypeScript | Application programming |
| Expo Router | Screen navigation |
| React Native Components | User interface |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
PawPal-Mobile-App/
│
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── explore.tsx
│   │   ├── home.tsx
│   │   ├── register.tsx
│   │   ├── add-pet.tsx
│   │   ├── pet-profile.tsx
│   │   ├── add-schedule.tsx
│   │   ├── care-schedule.tsx
│   │   ├── add-health-record.tsx
│   │   ├── health-records.tsx
│   │   └── health-record-details.tsx
│   │
│   ├── components/
│   ├── constants/
│   ├── hooks/
│   └── global.css
│
├── assets/
├── scripts/
├── app.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code
- Expo Go (for testing on a physical device)

### Step 1: Clone the Repository

```bash
git clone https://github.com/bsef24m042-ui/PawPal-Mobile-App.git
```

### Step 2: Navigate to the Project

```bash
cd PawPal-Mobile-App
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Application

```bash
npx