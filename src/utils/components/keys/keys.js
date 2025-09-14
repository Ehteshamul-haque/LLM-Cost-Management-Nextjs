import React, { useEffect, useState, useMemo } from 'react';
import { Table, Button, Space, Modal, Form, Input, Select, message, Tag, Tooltip } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import axios from 'axios';

const { Option } = Select;

const dummyKeys = [
  {
    "_id": "key_openai_ecom",
    "providerId": "prov_openai",
    "projectId": "proj_ecom",
    "createdBy": "u_admin",
    "maskedKey": "sk-****abcd",
    "fullKey": "sk-openaikey-abcdefghijklmnopqrstuvwxyzabcd", // Dummy full key
    "createdAt": "2025-09-01T00:00:00Z"
  },
  {
    "_id": "key_anthropic_crm",
    "providerId": "prov_anthropic",
    "projectId": "proj_crm",
    "createdBy": "u_manager",
    "maskedKey": "sk-****wxyz",
    "fullKey": "sk-anthropickey-abcdefghijklmnopqrstuvwxyzabcd", // Dummy full key
    "createdAt": "2025-09-01T00:05:00Z"
  },
  {
    "_id": "key_google_cms",
    "providerId": "prov_google",
    "projectId": "proj_cms",
    "createdBy": "u_engineer",
    "maskedKey": "sk-****1234",
    "fullKey": "sk-googlekey-abcdefghijklmnopqrstuvwxyzabcd", // Dummy full key
    "createdAt": "2025-09-01T00:10:00Z"
  },
  {
    "_id": "key_openai_support",
    "providerId": "prov_openai",
    "projectId": "proj_support",
    "createdBy": "u_admin",
    "maskedKey": "sk-****mnop",
    "fullKey": "sk-openaikey-mnoptuvwxyzasdfghjklmn", // Dummy full key
    "createdAt": "2025-09-01T00:15:00Z"
  },
  {
    "_id": "key_perplexity_finance",
    "providerId": "prov_perplexity",
    "projectId": "proj_finance",
    "createdBy": "u_manager",
    "maskedKey": "sk-****efgh",
    "fullKey": "sk-perplexitykey-efghijklmnopqrstuvwxyzabcd", // Dummy full key
    "createdAt": "2025-09-01T00:20:00Z"
  }
];

const dummyProviders = [
  { "_id": "prov_openai", "name": "OpenAI" },
  { "_id": "prov_anthropic", "name": "Anthropic" },
  { "_id": "prov_google", "name": "Google" },
  { "_id": "prov_perplexity", "name": "Perplexity AI" }
];

const dummyProjects = [
  { "_id": "proj_ecom", "name": "E-commerce Dashboard" },
  { "_id": "proj_crm", "name": "CRM System" },
  { "_id": "proj_cms", "name": "CMS Platform" },
  { "_id": "proj_support", "name": "AI Support Assistant" },
  { "_id": "proj_finance", "name": "Financial Insights Tool" }
];

const dummyUsers = [
    { _id: "u_admin", name: "Admin User", email: "john@example.com", role: "admin" },
    { _id: "u_manager", name: "Manager User", email: "rahul@example.com", role: "manager" },
    { _id: "u_engineer", name: "Engineer User", email: "aryan@example.com", role: "engineer" },
    { _id: "u_viewer", name: "Viewer User", email: "raj@example.com", role: "viewer" },
];

const Keys = () => {
    const [keys, setKeys] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingKey, setEditingKey] = useState(null);
    const [form] = Form.useForm();
    const [providers, setProviders] = useState([]);
    const [projects, setProjects] = useState([]);
    const [users, setUsers] = useState([]);
    const [revealedKeys, setRevealedKeys] = useState({}); // State to manage revealed keys

    // Filter states
    const [selectedProjectFilter, setSelectedProjectFilter] = useState(null);
    const [selectedProviderFilter, setSelectedProviderFilter] = useState(null);

    useEffect(() => {
        setKeys(dummyKeys);
        setProviders(dummyProviders);
        setProjects(dummyProjects);
        setUsers(dummyUsers);
    }, []);

    const filteredKeys = useMemo(() => {
        let currentKeys = [...keys];

        if (selectedProjectFilter) {
            currentKeys = currentKeys.filter(key => key.projectId === selectedProjectFilter);
        }

        if (selectedProviderFilter) {
            currentKeys = currentKeys.filter(key => key.providerId === selectedProviderFilter);
        }

        return currentKeys;
    }, [keys, selectedProjectFilter, selectedProviderFilter]);

    const handleAddKey = () => {
        setEditingKey(null);
        form.resetFields();
        setIsModalVisible(true);
    };

    const handleEditKey = (key) => {
        setEditingKey(key);
        form.setFieldsValue(key);
        setIsModalVisible(true);
    };

    const handleDeleteKey = (keyId) => {
        Modal.confirm({
            title: 'Are you sure you want to delete this key?',
            onOk: () => {
                setKeys(keys.filter(key => key._id !== keyId));
                message.success('Key deleted successfully.');
            },
        });
    };

    const handleToggleKeyVisibility = (keyId) => {
        setRevealedKeys(prev => ({
            ...prev,
            [keyId]: !prev[keyId]
        }));
    };

    const handleModalOk = () => {
        form.validateFields().then(values => {
            if (editingKey) {
                setKeys(keys.map(key => (key._id === editingKey._id ? { ...key, ...values } : key)));
                message.success('Key updated successfully.');
            } else {
                // For a new key, assume fullKey is provided and generate maskedKey
                const fullKey = values.fullKey;
                const maskedKey = `sk-****${fullKey.slice(-4)}`;
                setKeys([...keys, { _id: Date.now().toString(), ...values, maskedKey, createdAt: new Date().toISOString() }]);
                message.success('Key added successfully.');
            }
            setIsModalVisible(false);
            form.resetFields();
        }).catch(info => {
            console.log('Validate Failed:', info);
        });
    };

    const keyColumns = [
        {
            title: 'Provider',
            dataIndex: 'providerId',
            key: 'providerId',
            render: (providerId) => providers.find(p => p._id === providerId)?.name || 'N/A',
        },
        {
            title: 'Project',
            dataIndex: 'projectId',
            key: 'projectId',
            render: (projectId) => projects.find(p => p._id === projectId)?.name || 'N/A',
        },
        {
            title: 'Created By',
            dataIndex: 'createdBy',
            key: 'createdBy',
            render: (createdBy) => users.find(u => u._id === createdBy)?.name || 'N/A',
        },
        {
            title: 'API Key',
            dataIndex: 'maskedKey',
            key: 'maskedKey',
            render: (text, record) => (
                <Space>
                    <Tooltip title="API keys are masked for security reasons. Click the eye icon to reveal.">
                        {revealedKeys[record._id] ? record.fullKey : text}
                    </Tooltip>
                    <Button
                        type="text"
                        icon={revealedKeys[record._id] ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                        onClick={() => handleToggleKeyVisibility(record._id)}
                    />
                </Space>
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                    <Button icon={<EditOutlined />} onClick={() => handleEditKey(record)}>Edit</Button>
                    <Button icon={<DeleteOutlined />} danger onClick={() => handleDeleteKey(record._id)}>Delete</Button>
                </Space>
            ),
        },
    ];

    return (
        <div style={{ padding: '20px' }}>
       
            <Space style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={handleAddKey}
                >
                    Add API Key
                </Button>
                <Space>
                    <Select
                        placeholder="Filter by Project"
                        allowClear
                        style={{ width: 180 }}
                        onChange={setSelectedProjectFilter}
                        value={selectedProjectFilter}
                    >
                        {projects.map(project => (
                            <Option key={project._id} value={project._id}>
                                {project.name}
                            </Option>
                        ))}
                    </Select>
                    <Select
                        placeholder="Filter by Provider"
                        allowClear
                        style={{ width: 180 }}
                        onChange={setSelectedProviderFilter}
                        value={selectedProviderFilter}
                    >
                        {providers.map(provider => (
                            <Option key={provider._id} value={provider._id}>
                                {provider.name}
                            </Option>
                        ))}
                    </Select>
                </Space>
            </Space>
            <Table
                columns={keyColumns}
                dataSource={filteredKeys}
                loading={loading}
                rowKey="_id"
                scroll={{ x: 'max-content' }}
            />

            <Modal
                title={editingKey ? 'Edit API Key' : 'Add New API Key'}
                open={isModalVisible}
                onOk={handleModalOk}
                onCancel={() => setIsModalVisible(false)}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="providerId"
                        label="Provider"
                        rules={[{ required: true, message: 'Please select a provider!' }]}
                    >
                        <Select placeholder="Select a provider">
                            {providers.map(provider => (
                                <Option key={provider._id} value={provider._id}>
                                    {provider.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="projectId"
                        label="Project"
                        rules={[{ required: true, message: 'Please select a project!' }]}
                    >
                        <Select placeholder="Select a project">
                            {projects.map(project => (
                                <Option key={project._id} value={project._id}>
                                    {project.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="createdBy"
                        label="Created By"
                        rules={[{ required: true, message: 'Please select who created this key!' }]}
                    >
                        <Select placeholder="Select user">
                            {users.map(user => (
                                <Option key={user._id} value={user._id}>
                                    {user.name} ({user.email})
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="fullKey"
                        label="Full API Key"
                        rules={[{ required: true, message: 'Please input the full API key!' }]}
                    >
                        <Input.Password placeholder="Enter full API key" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default Keys;
