import React from 'react';
import { Link } from 'react-router-dom';

interface NavigationProps {
  userRole: 'Admin' | 'Agency';
}

const Navigation: React.FC<NavigationProps> = ({ userRole }) => {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/destinations">Destinations</Link>
        </li>
        <li>
          <Link to="/bookings">Bookings</Link>
        </li>
        {userRole === 'Admin' && (
          <>
            <li>
              <Link to="/admin">Admin Panel</Link>
            </li>
            <li>
              <Link to="/users">Manage Users</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navigation;