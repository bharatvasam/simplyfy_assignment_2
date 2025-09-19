import React, { useEffect } from 'react';
import { Modal, Form, Input, Button, Row, Col } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, GlobalOutlined, HomeOutlined, BankOutlined } from '@ant-design/icons';

const EditUserModal = ({ visible, user, onSubmit, onCancel }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (user && visible) {
      form.setFieldsValue({
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone,
        website: user.website,
        companyName: user.company.name,
        street: user.address.street,
        suite: user.address.suite,
        city: user.address.city,
        zipcode: user.address.zipcode
      });
    }
  }, [user, visible, form]);

  const handleOk = () => {
    form.validateFields()
      .then(values => {
        const updatedUser = {
          name: values.name,
          username: values.username,
          email: values.email,
          phone: values.phone,
          website: values.website,
          company: {
            name: values.companyName
          },
          address: {
            street: values.street,
            suite: values.suite,
            city: values.city,
            zipcode: values.zipcode
          }
        };
        onSubmit(updatedUser);
        form.resetFields();
      })
      .catch(info => {
        console.log('Validate Failed:', info);
      });
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title="Edit User Details"
      open={visible}
      onOk={handleOk}
      onCancel={handleCancel}
      width={600}
      footer={[
        <Button key="cancel" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleOk}>
          Save Changes
        </Button>
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        name="editUserForm"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="name"
              label="Full Name"
              rules={[{ required: true, message: 'Please input the name!' }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Full Name" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="username"
              label="Username"
              rules={[{ required: true, message: 'Please input the username!' }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Username" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Please input the email!' },
                { type: 'email', message: 'Please enter a valid email!' }
              ]}
            >
              <Input prefix={<MailOutlined />} placeholder="Email" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="phone"
              label="Phone"
              rules={[{ required: true, message: 'Please input the phone!' }]}
            >
              <Input prefix={<PhoneOutlined />} placeholder="Phone" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="website"
              label="Website"
              rules={[{ required: true, message: 'Please input the website!' }]}
            >
              <Input prefix={<GlobalOutlined />} placeholder="Website" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="companyName"
              label="Company"
              rules={[{ required: true, message: 'Please input the company name!' }]}
            >
              <Input prefix={<BankOutlined />} placeholder="Company Name" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item label="Address">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="street"
                rules={[{ required: true, message: 'Please input the street!' }]}
              >
                <Input prefix={<HomeOutlined />} placeholder="Street" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="suite"
                rules={[{ required: true, message: 'Please input the suite!' }]}
              >
                <Input prefix={<HomeOutlined />} placeholder="Suite" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="city"
                rules={[{ required: true, message: 'Please input the city!' }]}
              >
                <Input prefix={<HomeOutlined />} placeholder="City" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="zipcode"
                rules={[{ required: true, message: 'Please input the zipcode!' }]}
              >
                <Input prefix={<HomeOutlined />} placeholder="Zipcode" />
              </Form.Item>
            </Col>
          </Row>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditUserModal;