import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Modal, Form, Input, Select, message, Card, Collapse } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import axios from 'axios';
import { PERMISSIONS, ROLES } from '@/utils/constants/permissions';
import { Checkbox, Divider } from 'antd';

const { Option, Panel } = Select;

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isRoleModalVisible, setIsRoleModalVisible] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [selectedRole, setSelectedRole] = useState(ROLES[0]);
    const [selectedPermissions, setSelectedPermissions] = useState({});
    const [form] = Form.useForm();

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await axios.get('/api/user');
            if (response.data.success) {
                setUsers(response.data.data);
            } else {
                message.error(response.data.message);
            }
        } catch (error) {
            message.error('Failed to fetch users.');
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleAdd = () => {
        setEditingUser(null);
        form.resetFields();
        setIsModalVisible(true);
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        form.setFieldsValue(user);
        setIsModalVisible(true);
    };

    const handleDelete = async (userId) => {
        try {
            const response = await axios.delete(`/api/user?id=${userId}`);
            if (response.data.success) {
                message.success('User deleted successfully.');
                fetchUsers();
            } else {
                message.error(response.data.message);
            }
        } catch (error) {
            message.error('Failed to delete user.');
            console.error('Error deleting user:', error);
        }
    };

    const handleModalOk = async () => {
        try {
            const values = await form.validateFields();
            if (editingUser) {
                // Update user
                const response = await axios.put(`/api/user?id=${editingUser._id}`, values);
                if (response.data.success) {
                    message.success('User updated successfully.');
                    setIsModalVisible(false);
                    fetchUsers();
                } else {
                    message.error(response.data.message);
                }
            } else {
                // Create user
                const response = await axios.post('/api/user', values);
                if (response.data.success) {
                    message.success('User created successfully.');
                    setIsModalVisible(false);
                    fetchUsers();
                } else {
                    message.error(response.data.message);
                }
            }
        } catch (error) {
            message.error('Failed to save user.');
            console.error('Error saving user:', error);
        }
    };

    const handleModalCancel = () => {
        setIsModalVisible(false);
    };

    const handleManageRoles = () => {
        setIsRoleModalVisible(true);
    };

    const handleRoleModalOk = () => {
        setIsRoleModalVisible(false);
    };

    const handleRoleModalCancel = () => {
        setIsRoleModalVisible(false);
    };

    const handleRoleChange = (value) => {
        setSelectedRole(value);
        setSelectedPermissions(PERMISSIONS[value] || {});
    };

    const handleSelectAll = (resource, checked) => {
        setSelectedPermissions(prev => ({
            ...prev,
            [resource]: checked ? [...PERMISSIONS[selectedRole][resource]] : [],
        }));
    };

    const handleSelectAllResources = (checked) => {
        const allPermissions = {};
        if (checked) {
            for (const roleResource in PERMISSIONS[selectedRole]) {
                allPermissions[roleResource] = [...PERMISSIONS[selectedRole][roleResource]];
            }
        }
        setSelectedPermissions(allPermissions);
    };

    const handlePermissionChange = (resource, action, checked) => {
        setSelectedPermissions(prev => {
            const currentActions = new Set(prev[resource] || []);
            if (checked) {
                currentActions.add(action);
            } else {
                currentActions.delete(action);
            }
            return {
                ...prev,
                [resource]: Array.from(currentActions),
            };
        });
    };

    const renderPermissions = () => {
        const permissionsForRole = PERMISSIONS[selectedRole];
        if (!permissionsForRole) return null;

        return Object.keys(permissionsForRole).map((resource) => (
            <Collapse.Panel
                header={(
                    <Space>
                        {resource.charAt(0).toUpperCase() + resource.slice(1)}
                        <Checkbox
                            onChange={(e) => handleSelectAll(resource, e.target.checked)}
                            checked={selectedPermissions[resource]?.length === permissionsForRole[resource].length && permissionsForRole[resource].length > 0}
                            indeterminate={selectedPermissions[resource]?.length > 0 && selectedPermissions[resource]?.length < permissionsForRole[resource].length}
                            onClick={(e) => e.stopPropagation()} // Prevent collapse from toggling when checkbox is clicked
                        >
                            Select All
                        </Checkbox>
                    </Space>
                )}
                key={resource}
            >
                <Space direction="horizontal" wrap>
                    {permissionsForRole[resource].map((action) => (
                        <Checkbox
                            key={action}
                            checked={selectedPermissions[resource]?.includes(action)}
                            onChange={(e) => handlePermissionChange(resource, action, e.target.checked)}
                        >
                            {action}
                        </Checkbox>
                    ))}
                </Space>
            </Collapse.Panel>
        ));
    };

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Role',
            dataIndex: 'role',
            key: 'role',
        },
        {
            title: 'Team ID',
            dataIndex: 'teamId',
            key: 'teamId',
            render: (teamId) => teamId || 'N/A',
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                    <Button icon={<EditOutlined />} onClick={() => handleEdit(record)}>Edit</Button>
                    <Button icon={<DeleteOutlined />} danger onClick={() => handleDelete(record._id)}>Delete</Button>
                </Space>
            ),
        },
    ];

    return (
        <div style={{ padding: '20px' }}>
            <Card
                title="User Management"
                extra={
                    <Space>
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            onClick={handleAdd}
                        >
                            Add User
                        </Button>
                        <Button
                            onClick={handleManageRoles}
                        >
                            Manage Roles
                        </Button>
                    </Space>
                }
            >
                <Table
                    columns={columns}
                    dataSource={users}
                    loading={loading}
                    rowKey="_id"
                />
            </Card>

            <Modal
                title={editingUser ? 'Edit User' : 'Add User'}
                open={isModalVisible}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                destroyOnClose={true} // Reset form fields when modal is closed
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="name"
                        label="Name"
                        rules={[{ required: true, message: 'Please input the name!' }]}
                    >
                        <Input />
                    </Form.Item>
                    {!editingUser && (
                        <Form.Item
                            name="email"
                            label="Email"
                            rules={[
                                { required: true, message: 'Please input the email!' },
                                { type: 'email', message: 'Please enter a valid email!' },
                            ]}
                        >
                            <Input />
                        </Form.Item>
                    )}
                    {!editingUser && (
                        <Form.Item
                            name="password"
                            label="Password"
                            rules={[{ required: true, message: 'Please input the password!' }]}
                        >
                            <Input.Password />
                        </Form.Item>
                    )}
                    <Form.Item
                        name="role"
                        label="Role"
                        rules={[{ required: true, message: 'Please select a role!' }]}
                    >
                        <Select placeholder="Select a role">
                            {ROLES.map(role => (
                                <Option key={role} value={role}>
                                    {role.charAt(0).toUpperCase() + role.slice(1)}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="teamId"
                        label="Team ID"
                    >
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>

            <Modal
                title="Manage Role Permissions"
                open={isRoleModalVisible}
                onOk={handleRoleModalOk}
                onCancel={handleRoleModalCancel}
                width={800}
                footer={null}
                destroyOnClose={true} // Reset form fields when modal is closed
            >
                <Form layout="vertical">
                    <Form.Item label="Select Role">
                        <Select value={selectedRole} onChange={handleRoleChange}>
                            {ROLES.map(role => (
                                <Option key={role} value={role}>
                                    {role.charAt(0).toUpperCase() + role.slice(1)}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <div style={{ maxHeight: '400px', overflowY: 'auto', border: '1px solid #f0f0f0', padding: '10px', borderRadius: '4px' }}>
                        <div style={{ marginBottom: '10px' }}>
                            <Checkbox
                                onChange={(e) => handleSelectAllResources(e.target.checked)}
                                checked={Object.keys(selectedPermissions).length > 0 && Object.keys(selectedPermissions).every(resource => selectedPermissions[resource].length === PERMISSIONS[selectedRole][resource]?.length)}
                                indeterminate={Object.keys(selectedPermissions).length > 0 && !Object.keys(selectedPermissions).every(resource => selectedPermissions[resource].length === PERMISSIONS[selectedRole][resource]?.length)}
                            >
                                Select All Permissions
                            </Checkbox>
                        </div>
                        <Collapse expandIconPosition="right" defaultActiveKey={Object.keys(PERMISSIONS[selectedRole] || {})}>
                            {renderPermissions()}
                        </Collapse>
                    </div>
                </Form>
            </Modal>
        </div>
    );
};

export default UserManagement;
