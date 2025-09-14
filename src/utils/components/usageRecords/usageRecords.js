import React, { useEffect, useState, useMemo } from 'react';
import { Table, Button, Space, Modal, Form, Input, Select, message, Tag, DatePicker, Typography } from 'antd';
import { EditOutlined, DeleteOutlined, FilterOutlined, CloseOutlined } from '@ant-design/icons';
import axios from 'axios';
import moment from 'moment';
import millify from 'millify';

const { Option } = Select;
const { RangePicker } = DatePicker;
const { Text } = Typography;

const dummyUsageRecords = [
  {
    "_id": "usage_001",
    "timestamp": "2025-09-14T10:00:00Z",
    "providerId": "prov_openai",
    "projectId": "proj_ecom",
    "userId": "u_admin",
    "model": "gpt-4o",
    "promptTokens": 100,
    "completionTokens": 50,
    "tokens": 150,
    "costUSD": 0.00125,
    "requestType": "chat",
    "requestId": "req_ecom_001"
  },
  {
    "_id": "usage_002",
    "timestamp": "2025-09-14T10:15:00Z",
    "providerId": "prov_anthropic",
    "projectId": "proj_crm",
    "userId": "u_manager",
    "model": "claude-3-opus",
    "promptTokens": 200,
    "completionTokens": 100,
    "tokens": 300,
    "costUSD": 0.0075,
    "requestType": "completion",
    "requestId": "req_crm_001"
  },
  {
    "_id": "usage_003",
    "timestamp": "2025-09-14T10:30:00Z",
    "providerId": "prov_google",
    "projectId": "proj_cms",
    "userId": "u_engineer",
    "model": "gemini-pro",
    "promptTokens": 120,
    "completionTokens": 60,
    "tokens": 180,
    "costUSD": 0.00072,
    "requestType": "chat",
    "requestId": "req_cms_001"
  },
  {
    "_id": "usage_004",
    "timestamp": "2025-09-14T10:45:00Z",
    "providerId": "prov_openai",
    "projectId": "proj_support",
    "userId": "u_admin",
    "model": "gpt-3.5-turbo",
    "promptTokens": 80,
    "completionTokens": 40,
    "tokens": 120,
    "costUSD": 0.00028,
    "requestType": "chat",
    "requestId": "req_support_001"
  },
  {
    "_id": "usage_005",
    "timestamp": "2025-09-14T11:00:00Z",
    "providerId": "prov_perplexity",
    "projectId": "proj_finance",
    "userId": "u_manager",
    "model": "perplexity-rag",
    "promptTokens": 150,
    "completionTokens": 70,
    "tokens": 220,
    "costUSD": 0.0034,
    "requestType": "search",
    "requestId": "req_finance_001"
  },
  {
    "_id": "usage_006",
    "timestamp": "2025-09-14T11:10:00Z",
    "providerId": "prov_openai",
    "projectId": "proj_ecom",
    "userId": "u_engineer",
    "model": "gpt-4o",
    "promptTokens": 110,
    "completionTokens": 55,
    "tokens": 165,
    "costUSD": 0.00135,
    "requestType": "chat",
    "requestId": "req_ecom_002"
  },
  {
    "_id": "usage_007",
    "timestamp": "2025-09-14T11:20:00Z",
    "providerId": "prov_anthropic",
    "projectId": "proj_crm",
    "userId": "u_viewer",
    "model": "claude-3-haiku",
    "promptTokens": 90,
    "completionTokens": 45,
    "tokens": 135,
    "costUSD": 0.000675,
    "requestType": "completion",
    "requestId": "req_crm_002"
  },
  {
    "_id": "usage_008",
    "timestamp": "2025-09-14T11:30:00Z",
    "providerId": "prov_google",
    "projectId": "proj_cms",
    "userId": "u_admin",
    "model": "gemini-nano",
    "promptTokens": 70,
    "completionTokens": 35,
    "tokens": 105,
    "costUSD": 0.00021,
    "requestType": "chat",
    "requestId": "req_cms_002"
  },
  {
    "_id": "usage_009",
    "timestamp": "2025-09-14T11:40:00Z",
    "providerId": "prov_perplexity",
    "projectId": "proj_support",
    "userId": "u_manager",
    "model": "perplexity-rag",
    "promptTokens": 130,
    "completionTokens": 65,
    "tokens": 195,
    "costUSD": 0.0029,
    "requestType": "search",
    "requestId": "req_support_002"
  },
  {
    "_id": "usage_010",
    "timestamp": "2025-09-14T11:50:00Z",
    "providerId": "prov_openai",
    "projectId": "proj_finance",
    "userId": "u_engineer",
    "model": "gpt-4o",
    "promptTokens": 160,
    "completionTokens": 80,
    "tokens": 240,
    "costUSD": 0.00195,
    "requestType": "chat",
    "requestId": "req_finance_002"
  },
  {
    "_id": "usage_011",
    "timestamp": "2025-09-14T12:00:00Z",
    "providerId": "prov_anthropic",
    "projectId": "proj_ecom",
    "userId": "u_viewer",
    "model": "claude-3-opus",
    "promptTokens": 180,
    "completionTokens": 90,
    "tokens": 270,
    "costUSD": 0.00675,
    "requestType": "completion",
    "requestId": "req_ecom_003"
  },
  {
    "_id": "usage_012",
    "timestamp": "2025-09-14T12:10:00Z",
    "providerId": "prov_google",
    "projectId": "proj_crm",
    "userId": "u_admin",
    "model": "gemini-pro",
    "promptTokens": 140,
    "completionTokens": 70,
    "tokens": 210,
    "costUSD": 0.00084,
    "requestType": "chat",
    "requestId": "req_crm_003"
  },
  {
    "_id": "usage_013",
    "timestamp": "2025-09-14T12:20:00Z",
    "providerId": "prov_perplexity",
    "projectId": "proj_cms",
    "userId": "u_manager",
    "model": "perplexity-rag",
    "promptTokens": 100,
    "completionTokens": 50,
    "tokens": 150,
    "costUSD": 0.00225,
    "requestType": "search",
    "requestId": "req_cms_003"
  },
  {
    "_id": "usage_014",
    "timestamp": "2025-09-14T12:30:00Z",
    "providerId": "prov_openai",
    "projectId": "proj_support",
    "userId": "u_engineer",
    "model": "gpt-3.5-turbo",
    "promptTokens": 90,
    "completionTokens": 45,
    "tokens": 135,
    "costUSD": 0.000315,
    "requestType": "chat",
    "requestId": "req_support_003"
  },
  {
    "_id": "usage_015",
    "timestamp": "2025-09-14T12:40:00Z",
    "providerId": "prov_anthropic",
    "projectId": "proj_finance",
    "userId": "u_viewer",
    "model": "claude-3-haiku",
    "promptTokens": 110,
    "completionTokens": 55,
    "tokens": 165,
    "costUSD": 0.000825,
    "requestType": "completion",
    "requestId": "req_finance_003"
  }
];

const dummyProviders = [
    { "_id": "prov_openai", "name": "OpenAI", models: ["gpt-4o", "gpt-3.5-turbo"] },
    { "_id": "prov_anthropic", "name": "Anthropic", models: ["claude-3-opus", "claude-3-haiku"] },
    { "_id": "prov_google", "name": "Google", models: ["gemini-pro", "gemini-nano"] },
    { "_id": "prov_perplexity", "name": "Perplexity AI", models: ["perplexity-rag"] }
];

const dummyProjects = [
    { "_id": "proj_ecom", "name": "E-commerce Dashboard", "teamId": "team_ai" },
    { "_id": "proj_crm", "name": "CRM System", "teamId": "team_research" },
    { "_id": "proj_cms", "name": "CMS Platform", "teamId": "team_ops" },
    { "_id": "proj_support", "name": "AI Support Assistant", "teamId": "team_ai" },
    { "_id": "proj_finance", "name": "Financial Insights Tool", "teamId": "team_research" }
];

const dummyUsers = [
    { _id: "u_admin", name: "Admin User", email: "admin@example.com", role: "admin" },
    { _id: "u_manager", name: "Manager User", email: "manager@example.com", role: "manager" },
    { _id: "u_engineer", name: "Engineer User", email: "engineer@example.com", role: "engineer" },
    { _id: "u_viewer", name: "Viewer User", email: "viewer@example.com", role: "viewer" },
];

const dummyTeams = [
    { "_id": "team_ai", "name": "AI Team" },
    { "_id": "team_research", "name": "Research Team" },
    { "_id": "team_ops", "name": "Ops Team" }
];

const dummyRequestTypes = ["chat", "completion", "search", "embedding"];

const UsageRecords = () => {
    const [allUsageRecords, setAllUsageRecords] = useState([]);
    const [filteredUsageRecords, setFilteredUsageRecords] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isEditModalVisible, setIsEditModalVisible] = useState(false); 
    const [editingRecord, setEditingRecord] = useState(null);
    const [form] = Form.useForm();
    const [providers, setProviders] = useState([]);
    const [projects, setProjects] = useState([]);
    const [users, setUsers] = useState([]);
    const [teams, setTeams] = useState([]);

    // Filter states
    const [dateRange, setDateRange] = useState(null);
    const [selectedProject, setSelectedProject] = useState(null);
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [selectedRole, setSelectedRole] = useState(null);
    const [selectedProvider, setSelectedProvider] = useState(null);
    const [modelFilter, setModelFilter] = useState(null);
    const [requestTypeFilter, setRequestTypeFilter] = useState(null);
    const [requestIdFilter, setRequestIdFilter] = useState('');

    // Filter modal state
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [tempFilters, setTempFilters] = useState({}); // To hold filters before applying

    useEffect(() => {
        setAllUsageRecords(dummyUsageRecords);
        setProviders(dummyProviders);
        setProjects(dummyProjects);
        setUsers(dummyUsers);
        setTeams(dummyTeams);
    }, []);

    const applyFilters = useMemo(() => {
        let filteredData = [...allUsageRecords];

        // Date range filter
        if (dateRange && dateRange.length === 2) {
            const [startDate, endDate] = dateRange;
            filteredData = filteredData.filter(record => {
                const recordDate = moment(record.timestamp);
                return recordDate.isBetween(startDate, endDate, null, '[]');
            });
        }

        // Project filter
        if (selectedProject) {
            filteredData = filteredData.filter(record => record.projectId === selectedProject);
        }

        // Team filter (indirectly through projects)
        if (selectedTeam) {
            const teamProjects = projects.filter(proj => proj.teamId === selectedTeam).map(proj => proj._id);
            filteredData = filteredData.filter(record => teamProjects.includes(record.projectId));
        }

        // Role filter (indirectly through users)
        if (selectedRole) {
            const roleUsers = users.filter(user => user.role === selectedRole).map(user => user._id);
            filteredData = filteredData.filter(record => roleUsers.includes(record.userId));
        }

        // Provider filter
        if (selectedProvider) {
            filteredData = filteredData.filter(record => record.providerId === selectedProvider);
        }

        // Model filter
        if (modelFilter) {
            filteredData = filteredData.filter(record => record.model === modelFilter);
        }

        // Request Type filter
        if (requestTypeFilter) {
            filteredData = filteredData.filter(record => record.requestType === requestTypeFilter);
        }

        // Request ID filter
        if (requestIdFilter) {
            filteredData = filteredData.filter(record => record.requestId.toLowerCase().includes(requestIdFilter.toLowerCase()));
        }

        return filteredData;
    }, [allUsageRecords, dateRange, selectedProject, selectedTeam, selectedRole, selectedProvider, modelFilter, requestTypeFilter, requestIdFilter, projects, users]);

    useEffect(() => {
        setFilteredUsageRecords(applyFilters);
    }, [applyFilters]);

    const handleEditRecord = (record) => {
        setEditingRecord(record);
        form.setFieldsValue({ ...record, timestamp: moment(record.timestamp) });
        setIsEditModalVisible(true);
    };

    const handleDeleteRecord = (recordId) => {
        Modal.confirm({
            title: 'Are you sure you want to delete this usage record?',
            onOk: () => {
                setAllUsageRecords(allUsageRecords.filter(record => record._id !== recordId));
                message.success('Usage record deleted successfully.');
            },
        });
    };

    const handleEditModalOk = () => {
        form.validateFields().then(values => {
            const newValues = { ...values, timestamp: values.timestamp.toISOString() };
            setAllUsageRecords(allUsageRecords.map(record => (record._id === editingRecord._id ? { ...record, ...newValues } : record)));
            message.success('Usage record updated successfully.');
            setIsEditModalVisible(false);
            form.resetFields();
        }).catch(info => {
            console.log('Validate Failed:', info);
        });
    };

    const handleFilterModalOk = () => {
        // Apply filters from tempFilters to actual filter states
        setDateRange(tempFilters.dateRange || null);
        setSelectedProject(tempFilters.selectedProject || null);
        setSelectedTeam(tempFilters.selectedTeam || null);
        setSelectedRole(tempFilters.selectedRole || null);
        setSelectedProvider(tempFilters.selectedProvider || null);
        setModelFilter(tempFilters.modelFilter || null);
        setRequestTypeFilter(tempFilters.requestTypeFilter || null);
        setRequestIdFilter(tempFilters.requestIdFilter || '');
        setIsFilterModalVisible(false);
    };

    const handleFilterModalCancel = () => {
        setIsFilterModalVisible(false);
        // Reset temp filters if canceled
        setTempFilters({
            dateRange,
            selectedProject,
            selectedTeam,
            selectedRole,
            selectedProvider,
            modelFilter,
            requestTypeFilter,
            requestIdFilter,
        });
    };

    const handleRemoveFilter = (filterType) => {
        switch (filterType) {
            case 'dateRange':
                setDateRange(null);
                break;
            case 'selectedProject':
                setSelectedProject(null);
                break;
            case 'selectedTeam':
                setSelectedTeam(null);
                break;
            case 'selectedRole':
                setSelectedRole(null);
                break;
            case 'selectedProvider':
                setSelectedProvider(null);
                break;
            case 'modelFilter':
                setModelFilter(null);
                break;
            case 'requestTypeFilter':
                setRequestTypeFilter(null);
                break;
            case 'requestIdFilter':
                setRequestIdFilter('');
                break;
            default:
                break;
        }
    };

    const getActiveFilters = () => {
        const filters = [];
        if (dateRange) filters.push({ type: 'dateRange', value: `${moment(dateRange[0]).format('MMM D, YYYY')} - ${moment(dateRange[1]).format('MMM D, YYYY')}` });
        if (selectedProject) filters.push({ type: 'selectedProject', value: projects.find(p => p._id === selectedProject)?.name });
        if (selectedTeam) filters.push({ type: 'selectedTeam', value: teams.find(t => t._id === selectedTeam)?.name });
        if (selectedRole) filters.push({ type: 'selectedRole', value: selectedRole });
        if (selectedProvider) filters.push({ type: 'selectedProvider', value: providers.find(p => p._id === selectedProvider)?.name });
        if (modelFilter) filters.push({ type: 'modelFilter', value: modelFilter });
        if (requestTypeFilter) filters.push({ type: 'requestTypeFilter', value: requestTypeFilter });
        if (requestIdFilter) filters.push({ type: 'requestIdFilter', value: requestIdFilter });
        return filters;
    };

    const usageColumns = [
        {
            title: 'Timestamp',
            dataIndex: 'timestamp',
            key: 'timestamp',
            render: (text) => moment(text).format('YYYY-MM-DD HH:mm'),
        },
        {
            title: 'Provider',
            dataIndex: 'providerId',
            key: 'providerId',
            render: (providerId) => <Tag color="blue">{providers.find(p => p._id === providerId)?.name || 'N/A'}</Tag>,
        },
        {
            title: 'Project',
            dataIndex: 'projectId',
            key: 'projectId',
            render: (projectId) => projects.find(p => p._id === projectId)?.name || 'N/A',
        },
        {
            title: 'User',
            dataIndex: 'userId',
            key: 'userId',
            render: (userId) => users.find(u => u._id === userId)?.name || 'N/A',
        },
        {
            title: 'Model',
            dataIndex: 'model',
            key: 'model',
            render: (model) => <Tag color="green">{model}</Tag>,
        },
        {
            title: 'Prompt Tokens',
            dataIndex: 'promptTokens',
            key: 'promptTokens',
        },
        {
            title: 'Completion Tokens',
            dataIndex: 'completionTokens',
            key: 'completionTokens',
        },
        {
            title: 'Total Tokens',
            dataIndex: 'tokens',
            key: 'tokens',
        },
        {
            title: 'Cost (USD)',
            dataIndex: 'costUSD',
            key: 'costUSD',
            render: (cost) => `$${cost}`,
        },
        {
            title: 'Request Type',
            dataIndex: 'requestType',
            key: 'requestType',
        },
        {
            title: 'Request ID',
            dataIndex: 'requestId',
            key: 'requestId',
        },
    ];

    return (
        <div style={{ padding: '20px' }}>
            <Space style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <RangePicker showTime format="YYYY-MM-DD HH:mm" onChange={setDateRange} style={{ marginRight: '16px' }} />
                <Button type="primary" icon={<FilterOutlined />} onClick={() => {
                    // Initialize tempFilters with current active filters when opening modal
                    setTempFilters({
                        dateRange,
                        selectedProject,
                        selectedTeam,
                        selectedRole,
                        selectedProvider,
                        modelFilter,
                        requestTypeFilter,
                        requestIdFilter,
                    });
                    setIsFilterModalVisible(true);
                }}>Filter Records</Button>
            </Space>
            <Space wrap style={{ marginBottom: '16px' }}>
                {getActiveFilters().map(filter => (
                    <Tag
                        key={filter.type}
                        closable
                        onClose={() => handleRemoveFilter(filter.type)}
                        color="blue"
                    >
                        {filter.type.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}: {filter.value}
                    </Tag>
                ))}
            </Space>

            <Table
                columns={usageColumns}
                dataSource={filteredUsageRecords}
                loading={loading}
                rowKey="_id"
                scroll={{ x: 'max-content' }}
                pagination={{ pageSize: 10 }}
            />

            <Modal
                title="Filter Usage Records"
                open={isFilterModalVisible}
                onOk={handleFilterModalOk}
                onCancel={handleFilterModalCancel}
            >
                <Form layout="vertical" initialValues={{
                    selectedProject: selectedProject,
                    selectedTeam: selectedTeam,
                    selectedRole: selectedRole,
                    selectedProvider: selectedProvider,
                    modelFilter: modelFilter,
                    requestTypeFilter: requestTypeFilter,
                    requestIdFilter: requestIdFilter,
                }}>
                   
                    <Form.Item label="Project">
                        <Select placeholder="Select Project" allowClear style={{ width: '100%' }} onChange={value => setTempFilters(prev => ({ ...prev, selectedProject: value }))}>
                            {projects.map(project => <Option key={project._id} value={project._id}>{project.name}</Option>)}
                        </Select>
                    </Form.Item>
                    <Form.Item label="Team">
                        <Select placeholder="Select Team" allowClear style={{ width: '100%' }} onChange={value => setTempFilters(prev => ({ ...prev, selectedTeam: value }))}>
                            {teams.map(team => <Option key={team._id} value={team._id}>{team.name}</Option>)}
                        </Select>
                    </Form.Item>
                    <Form.Item label="Role">
                        <Select placeholder="Select Role" allowClear style={{ width: '100%' }} onChange={value => setTempFilters(prev => ({ ...prev, selectedRole: value }))}>
                            <Option value="admin">Admin</Option>
                            <Option value="manager">Manager</Option>
                            <Option value="engineer">Engineer</Option>
                            <Option value="viewer">Viewer</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item label="Provider">
                        <Select placeholder="Select Provider" allowClear style={{ width: '100%' }} onChange={value => setTempFilters(prev => ({ ...prev, selectedProvider: value }))}>
                            {providers.map(provider => <Option key={provider._id} value={provider._id}>{provider.name}</Option>)}
                        </Select>
                    </Form.Item>
                    <Form.Item label="Model">
                        <Select placeholder="Select Model" allowClear style={{ width: '100%' }} onChange={value => setTempFilters(prev => ({ ...prev, modelFilter: value }))}>
                            {[...new Set(allUsageRecords.map(record => record.model))].map(model => (
                                <Option key={model} value={model}>{model}</Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item label="Request Type">
                        <Select placeholder="Select Request Type" allowClear style={{ width: '100%' }} onChange={value => setTempFilters(prev => ({ ...prev, requestTypeFilter: value }))}>
                            {[...new Set(allUsageRecords.map(record => record.requestType))].map(type => (
                                <Option key={type} value={type}>{type}</Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item label="Request ID">
                        <Input placeholder="Request ID" onChange={e => setTempFilters(prev => ({ ...prev, requestIdFilter: e.target.value }))} />
                    </Form.Item>
                </Form>
            </Modal>

            <Modal
                title={editingRecord ? 'Edit Usage Record' : 'Add New Usage Record'}
                open={isEditModalVisible}
                onOk={handleEditModalOk}
                onCancel={() => setIsEditModalVisible(false)}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="timestamp"
                        label="Timestamp"
                        rules={[{ required: true, message: 'Please select a timestamp!' }]}
                    >
                        <DatePicker showTime format="YYYY-MM-DD HH:mm" style={{ width: '100%' }} />
                    </Form.Item>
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
                        name="userId"
                        label="User"
                    >
                        <Select placeholder="Select a user (optional)" allowClear>
                            {users.map(user => (
                                <Option key={user._id} value={user._id}>
                                    {user.name} ({user.email})
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="model"
                        label="Model"
                        rules={[{ required: true, message: 'Please input the model!' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="promptTokens"
                        label="Prompt Tokens"
                        rules={[{ required: true, type: 'number', message: 'Please input prompt tokens!' }]}
                    >
                        <Input type="number" />
                    </Form.Item>
                    <Form.Item
                        name="completionTokens"
                        label="Completion Tokens"
                        rules={[{ required: true, type: 'number', message: 'Please input completion tokens!' }]}
                    >
                        <Input type="number" />
                    </Form.Item>
                    <Form.Item
                        name="tokens"
                        label="Total Tokens"
                        rules={[{ required: true, type: 'number', message: 'Please input total tokens!' }]}
                    >
                        <Input type="number" />
                    </Form.Item>
                    <Form.Item
                        name="costUSD"
                        label="Cost (USD)"
                        rules={[{ required: true, type: 'number', message: 'Please input the cost!' }]}
                    >
                        <Input type="number" step="0.000001" />
                    </Form.Item>
                    <Form.Item
                        name="requestType"
                        label="Request Type"
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="requestId"
                        label="Request ID"
                    >
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default UsageRecords;
