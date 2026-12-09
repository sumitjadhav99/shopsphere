import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ user, isAuthLoading, children }) => {
    if (isAuthLoading) {
        return <p>Loading...</p>
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    return children;
};

export default ProtectedRoute;