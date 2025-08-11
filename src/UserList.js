import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UserList.css';

const UserList = () => {
  const [listOfUsers, setListOfUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setListOfUsers(response.data);
        setError(null);
      } catch (err) {
        setError('Erreur lors du chargement des utilisateurs');
        console.error('Erreur:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Chargement des utilisateurs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
      </div>
    );
  }

  return (
    <div className="user-list-container">
      <h1 className="user-list-title">Liste des Utilisateurs</h1>
      <div className="users-grid">
        {listOfUsers.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-avatar">
              <span>{user.name.charAt(0).toUpperCase()}</span>
            </div>
            <div className="user-info">
              <h3 className="user-name">{user.name}</h3>
              <p className="user-username">@{user.username}</p>
              <p className="user-email">{user.email}</p>
              <div className="user-details">
                <p><strong>Téléphone:</strong> {user.phone}</p>
                <p><strong>Site web:</strong> {user.website}</p>
                <p><strong>Entreprise:</strong> {user.company.name}</p>
              </div>
              <div className="user-address">
                <p><strong>Adresse:</strong></p>
                <p>{user.address.street}, {user.address.suite}</p>
                <p>{user.address.city}, {user.address.zipcode}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
