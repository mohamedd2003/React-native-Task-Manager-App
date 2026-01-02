# Task Manager - Professional Technical Documentation

This project is a sophisticated, efficient, and cross-platform Task Management application engineered with React Native and Expo. It follows industry-standard architectural patterns to ensure high performance and maintainability.

## 1. Getting Started: Setup and Execution

To set up the development environment and run the application locally, follow these steps:

### Prerequisites
- Node.js (LTS version recommended)
- npm or yarn
- Expo Go app on your mobile device (or an Android/iOS emulator)

### Installation
1. Clone the repository to your local machine.
2. Navigate to the project root directory:
   ```bash
   cd task-manager
   ```
3. Install the required dependencies:
   ```bash
   npm install
   ```

### Execution
Start the development server:
```bash
npx expo start
```
- Scan the QR code with your **Expo Go** app to run on a physical device.
- Press `a` for Android Emulator or `i` for iOS Simulator.

---

## 2. Application Overview and Features

The Task Manager provides a seamless experience for organizing daily activities with local data persistence.

### Core Features
- **Task Creation**: Add new tasks with real-time validation.
- **Task Management (CRUD)**: Create, Read, Update, and Delete tasks.
- **State Categorization**: Tasks are automatically sorted into "Pending" and "Completed" blocks.
- **Persistent Storage**: Data remains saved on the device even after closing the app or restarting the phone.
- **Interactive Modals**: Integrated confirmation workflows for critical actions like deletion and editing.

### Special Instructions for Usage
- **Validation Rule**: To maintain high-quality data, a task description must be at least **10 characters** long. The app will prevent submission and notify you if the requirement isn't met.
- **Interaction**: Tap the circle next to a task to toggle its completion status. Use the pencil icon to edit and the trash icon to delete.
- **Backdrop Closing**: Modals can be closed by tapping the blurred backdrop area for a more natural mobile UX.

---

## 3. Third-Party Libraries and Integration

We utilize a robust ecosystem of libraries to enhance performance and functionality:

- **@react-native-async-storage/async-storage**: Used as the persistence layer to store task data locally.
- **nativewind**: The primary styling engine. It provides Tailwind CSS capabilities to React Native, ensuring a consistent and responsive design.
- **react-native-uuid**: Provides unique identifiers for each task, ensuring data integrity during list operations and state updates.
- **react-native-toast-message**: Manages the global notification system to provide non-intrusive feedback (success/error) after user actions.
- **@expo/vector-icons**: Integrated for professional-grade iconography (Ionicons and FontAwesome), improving the visual hierarchy.
- **expo-router**: Implements file-based routing and deep-linking capabilities for a native-like navigation experience.

---

## 4. Architectural Summary

- **Tech Stack**: React 19, React Native 0.81, Expo SDK 54.
- **State Management**: Optimized Custom Hooks (`useTask`) with `React.memo` integration to prevent unnecessary re-renders during text input.
- **Project Structure**:
  - `app/src/components`: UI components focused on visual representation.
  - `app/src/hooks`: Centralized business logic and storage interaction.
  - `app/src/screens`: Composition layer for page-level orchestration.
  - `app/src/types`: Strict TypeScript interface definitions.
