import React, { useContext } from 'react';
import UserContext from '../context/UserContext';
import '../App.css';

function Profile() {
  const { user } = useContext(UserContext);

  if (!user) return <div className="profile-container">Please login</div>;

  return (
    <div className="profile-container">
      Welcome <span>{user.username}</span>
    </div>
  );
}

export default Profile;
