import React, { useState, useEffect } from 'react';
import { Layout, Row, Col, Spin, Typography, message } from 'antd';
import 'antd/dist/reset.css';
import './App.css';
import UserCard from './components/UserCard';
import EditUserModal from './components/EditUserModal';

const { Content } = Layout;
const { Title } = Typography;

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const userData = await response.json();
        
        const usersWithAvatars = userData.map(user => ({
          ...user,
          avatar: `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`,
          liked: false
        }));
        
        setUsers(usersWithAvatars);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching users:', error);
        message.error('Failed to fetch users data');
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleLike = (userId) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, liked: !user.liked }
        : user
    ));
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setEditModalVisible(true);
  };

  const handleDelete = (userId) => {
    setUsers(users.filter(user => user.id !== userId));
    message.success('User deleted successfully');
  };

  const handleEditSubmit = (values) => {
    setUsers(users.map(user => 
      user.id === selectedUser.id 
        ? { ...user, ...values }
        : user
    ));
    setEditModalVisible(false);
    setSelectedUser(null);
    message.success('User updated successfully');
  };

  const handleModalClose = () => {
    setEditModalVisible(false);
    setSelectedUser(null);
  };

  if (loading) {
    return (
      <Layout className="layout">
        <Content style={{ padding: '50px', textAlign: 'center', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Spin size="large" />
        </Content>
      </Layout>
    );
  }

  return (
    <Layout className="layout">
      <Content style={{ padding: '20px 50px', minHeight: '100vh' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Title level={1} style={{ textAlign: 'center', marginBottom: '40px' }}>
            User Profiles
          </Title>
          
          <Row gutter={[24, 24]}>
            {users.map(user => (
              <Col 
                key={user.id}
                xs={24}
                sm={12} 
                md={8}
                lg={6}
              >
                <UserCard 
                  user={user}
                  onLike={handleLike}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </Col>
            ))}
          </Row>
        </div>
      </Content>
      
      <EditUserModal
        visible={editModalVisible}
        user={selectedUser}
        onSubmit={handleEditSubmit}
        onCancel={handleModalClose}
      />
    </Layout>
  );
}

export default App;
