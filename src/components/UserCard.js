import React from 'react';
import { Card, Button, Avatar, Typography, Space, Tooltip } from 'antd';
import { HeartOutlined, HeartFilled, EditOutlined, DeleteOutlined, PhoneOutlined, MailOutlined, GlobalOutlined } from '@ant-design/icons';

const { Meta } = Card;
const { Text, Paragraph } = Typography;

const UserCard = ({ user, onLike, onEdit, onDelete }) => {
  const handleLike = () => {
    onLike(user.id);
  };

  const handleEdit = () => {
    onEdit(user);
  };

  const handleDelete = () => {
    onDelete(user.id);
  };

  return (
    <Card
      hoverable
      style={{ 
        height: '100%',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}
      actions={[
        <Tooltip title={user.liked ? 'Unlike' : 'Like'}>
          <Button 
            type="text" 
            icon={user.liked ? <HeartFilled style={{ color: '#ff4d4f' }} /> : <HeartOutlined />}
            onClick={handleLike}
          />
        </Tooltip>,
        <Tooltip title="Edit">
          <Button 
            type="text" 
            icon={<EditOutlined />}
            onClick={handleEdit}
          />
        </Tooltip>,
        <Tooltip title="Delete">
          <Button 
            type="text" 
            icon={<DeleteOutlined />}
            onClick={handleDelete}
            danger
          />
        </Tooltip>
      ]}
    >
      <Meta
        avatar={
          <Avatar 
            size={64} 
            src={user.avatar}
            style={{ marginBottom: '16px' }}
          />
        }
        title={
          <div style={{ textAlign: 'center' }}>
            <Typography.Title level={4} style={{ margin: 0 }}>
              {user.name}
            </Typography.Title>
            <Text type="secondary">@{user.username}</Text>
          </div>
        }
      />
      
      <div style={{ marginTop: '16px' }}>
        <Space direction="vertical" size="small" style={{ width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MailOutlined style={{ color: '#1890ff' }} />
            <Text ellipsis>{user.email}</Text>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PhoneOutlined style={{ color: '#52c41a' }} />
            <Text ellipsis>{user.phone}</Text>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <GlobalOutlined style={{ color: '#722ed1' }} />
            <Text ellipsis>
              <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">
                {user.website}
              </a>
            </Text>
          </div>
        </Space>
        
        <div style={{ marginTop: '12px' }}>
          <Text strong>Company:</Text>
          <br />
          <Text>{user.company.name}</Text>
        </div>
        
        <div style={{ marginTop: '12px' }}>
          <Text strong>Address:</Text>
          <br />
          <Paragraph ellipsis={{ rows: 2 }} style={{ margin: 0, fontSize: '12px' }}>
            {user.address.street}, {user.address.suite}
            <br />
            {user.address.city}, {user.address.zipcode}
          </Paragraph>
        </div>
      </div>
    </Card>
  );
};

export default UserCard;