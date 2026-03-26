import { RouterProvider } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { router } from './router';
import ChatOverlay from './components/ChatOverlay';
import ErrorBoundary from './components/ErrorBoundary';

/** Global component to wrap the router and provide contextual overlays */
const AppContent = () => {
    const { isAuthenticated } = useAuth();
    return (
        <div className="app-root">
            <RouterProvider router={router} />
            {isAuthenticated && <ChatOverlay />}
        </div>
    );
};

function App() {
  return (
    <ErrorBoundary>
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
