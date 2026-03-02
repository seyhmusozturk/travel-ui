import React from 'react';

const Header: React.FC<{ username: string; userRole: string; onLogout: () => void }> = ({ username, userRole, onLogout }) => {
    return (
        <header>
            <div className="header-content">
                <h1>Travel Application</h1>
                <div className="user-info">
                    <span>{username}</span>
                    <span>({userRole})</span>
                    <button onClick={onLogout}>Logout</button>
                </div>
            </div>
        </header>
    );
};

export default Header;