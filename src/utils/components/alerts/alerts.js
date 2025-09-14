import React, { useEffect, useState, useMemo } from 'react';
import { Table, Button, Space, Modal, Form, Input, Select, message, Tag, DatePicker, Switch } from 'antd';
import { CheckCircleOutlined, ExclamationCircleOutlined, FilterOutlined, SearchOutlined, PlusOutlined, EditOutlined, MinusCircleOutlined } from '@ant-design/icons';
import moment from 'moment';

const { Option } = Select;
const { RangePicker } = DatePicker;

const dummyAlerts = [
  {
    "_id": "alert_001",
    "budgetId": "budget_ecom",
    "projectId": "proj_ecom",
    "currentSpendUSD": 450,
    "thresholdPercent": 0.8,
    "message": "E-commerce Dashboard budget reached 80% threshold.",
    "notifiedChannels": "slack",
    "webhookUri": "https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX",
    "messageTemplate": "Alert! Budget {{budget_name}} for project {{project_name}} reached {{threshold}}%."
  },
  {
    "_id": "alert_002",
    "budgetId": "budget_crm",
    "projectId": "proj_crm",
    "currentSpendUSD": 550,
    "thresholdPercent": 0.5,
    "message": "CRM System budget reached 50% threshold.",
    "notifiedChannels": "discord",
    "webhookUri": "https://discord.com/api/webhooks/1234567890/abcdefghijklmnopqrstuvwxyz",
    "messageTemplate": "CRM Project: Budget alert - {{budget_name}} at {{threshold}}%."
  },
  {
    "_id": "alert_003",
    "budgetId": "budget_cms",
    "projectId": "proj_cms",
    "currentSpendUSD": 250,
    "thresholdPercent": 0.75,
    "message": "CMS Platform budget reached 75% threshold.",
    "notifiedChannels": null,
    "webhookUri": null,
    "messageTemplate": null
  },
  {
    "_id": "alert_004",
    "budgetId": "budget_ecom",
    "projectId": "proj_ecom",
    "currentSpendUSD": 500,
    "thresholdPercent": 1.0,
    "message": "E-commerce Dashboard budget reached 100% threshold. Budget exceeded!",
    "notifiedChannels": "pagerduty",
    "webhookUri": "https://api.pagerduty.com/events/v2/enqueue",
    "messageTemplate": "PAGERDUTY: Urgent - {{project_name}} budget critical!"
  },
];

const dummyProjects = [
  { "_id": "proj_ecom", "name": "E-commerce Dashboard" },
  { "_id": "proj_crm", "name": "CRM System" },
  { "_id": "proj_cms", "name": "CMS Platform" },
  { "_id": "proj_support", "name": "AI Support Assistant" },
  { "_id": "proj_finance", "name": "Financial Insights Tool" }
];

const dummyBudgets = [
  { "_id": "budget_ecom", "name": "E-commerce Budget", "projectId": "proj_ecom" },
  { "_id": "budget_crm", "name": "CRM Budget", "projectId": "proj_crm" },
  { "_id": "budget_cms", "name": "CMS Budget", "projectId": "proj_cms" },
];

const Alerts = () => {
    const [allAlerts, setAllAlerts] = useState([]);
    const [filteredAlerts, setFilteredAlerts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [isCreateEditModalVisible, setIsCreateEditModalVisible] = useState(false); // New state
    const [editingAlert, setEditingAlert] = useState(null); // New state
    const [filterForm] = Form.useForm();
    const [createEditForm] = Form.useForm(); // New form instance for create/edit modal
    const [projects, setProjects] = useState([]);
    const [budgets, setBudgets] = useState([]);

    // Filter states
    const [searchFilter, setSearchFilter] = useState('');
    const [projectFilter, setProjectFilter] = useState(null);
    const [budgetFilter, setBudgetFilter] = useState(null);
    const [dateRangeFilter, setDateRangeFilter] = useState(null);

    useEffect(() => {
        setAllAlerts(dummyAlerts);
        setProjects(dummyProjects);
        setBudgets(dummyBudgets);

        filterForm.setFieldsValue({
            project: projectFilter,
            budget: budgetFilter,
        });
    }, []);

    const applyFilters = useMemo(() => {
        let currentAlerts = [...allAlerts];

        if (searchFilter) {
            currentAlerts = currentAlerts.filter(alert => {
                const projectName = projects.find(p => p._id === alert.projectId)?.name || '---';
                const budgetName = budgets.find(b => b._id === alert.budgetId)?.name || '---';
                return projectName.toLowerCase().includes(searchFilter.toLowerCase()) ||
                       budgetName.toLowerCase().includes(searchFilter.toLowerCase()) ||
                       alert.message.toLowerCase().includes(searchFilter.toLowerCase());
            });
        }

        if (projectFilter) {
            currentAlerts = currentAlerts.filter(alert => alert.projectId === projectFilter);
        }

        if (budgetFilter) {
            currentAlerts = currentAlerts.filter(alert => alert.budgetId === budgetFilter);
        }

        if (dateRangeFilter && dateRangeFilter.length === 2) {
            const [startDate, endDate] = dateRangeFilter;
            currentAlerts = currentAlerts.filter(alert => {
                const alertFiredAt = moment(alert.firedAt);
                return alertFiredAt.isBetween(startDate, endDate, 'day', '[]');
            });
        }

        return currentAlerts;
    }, [allAlerts, searchFilter, projectFilter, budgetFilter, dateRangeFilter, projects, budgets]);

    useEffect(() => {
        setFilteredAlerts(applyFilters);
    }, [applyFilters]);

    const handleAddAlert = () => {
        setEditingAlert(null);
        createEditForm.resetFields();
        setIsCreateEditModalVisible(true);
    };

    const handleEditAlert = (alert) => {
        setEditingAlert(alert);
        createEditForm.setFieldsValue({
            ...alert,
            currentSpendUSD: alert.currentSpendUSD,
            thresholdPercent: alert.thresholdPercent,
            notifiedChannels: alert.notifiedChannels || null, // Ensure single string or null
            webhookUri: alert.webhookUri || '',
            messageTemplate: alert.messageTemplate || '',
        });
        setIsCreateEditModalVisible(true);
    };

    const handleCreateEditModalOk = () => {
        createEditForm.validateFields().then(values => {
            const newAlert = {
                ...values,
                _id: editingAlert ? editingAlert._id : `alert_${Date.now()}`,
                message: values.message || "",
                notifiedChannels: values.notifiedChannels || null, // Ensure single string or null
                webhookUri: values.webhookUri || null,
                messageTemplate: values.messageTemplate || null,
            };

            if (editingAlert) {
                setAllAlerts(allAlerts.map(alert => (alert._id === editingAlert._id ? newAlert : alert)));
                message.success('Alert updated successfully.');
            } else {
                setAllAlerts([...allAlerts, newAlert]);
                message.success('Alert added successfully.');
            }
            setIsCreateEditModalVisible(false);
            createEditForm.resetFields();
        }).catch(info => {
            console.log('Validate Failed:', info);
        });
    };

    const handleCreateEditModalCancel = () => {
        setIsCreateEditModalVisible(false);
        createEditForm.resetFields();
    };

    const handleFilterButtonClick = () => {
        filterForm.setFieldsValue({
            project: projectFilter,
            budget: budgetFilter,
        });
        setIsFilterModalVisible(true);
    };

    const handleFilterModalOk = () => {
        filterForm.validateFields().then(values => {
            setProjectFilter(values.project);
            setBudgetFilter(values.budget);
            setIsFilterModalVisible(false);
        }).catch(info => {
            console.log('Validate Failed:', info);
        });
    };

    const handleFilterModalCancel = () => {
        setIsFilterModalVisible(false);
    };

    const handleRemoveFilter = (filterType) => {
        if (filterType === 'project') setProjectFilter(null);
        else if (filterType === 'budget') setBudgetFilter(null);
    };

    const alertColumns = [
        {
            title: 'Budget',
            dataIndex: 'budgetId',
            key: 'budgetId',
            render: (budgetId) => budgets.find(b => b._id === budgetId)?.name || '---',
        },
        // {
        //     title: 'Project',
        //     dataIndex: 'projectId',
        //     key: 'projectId',
        //     render: (projectId) => projects.find(p => p._id === projectId)?.name || '---',
        // },
        {
            title: 'Current Spend (USD)',
            dataIndex: 'currentSpendUSD',
            key: 'currentSpendUSD',
            render: (amount) => `$${amount.toFixed(2)}`,
        },
        {
            title: 'Threshold',
            dataIndex: 'thresholdPercent',
            key: 'thresholdPercent',
            render: (threshold) => <Tag color="volcano">{(threshold * 100)}%</Tag>,
        },
        {
            title: 'Notified Channels',
            dataIndex: 'notifiedChannels',
            key: 'notifiedChannels',
            render: (channel) => (
                channel ? (
                    <Tag key={channel} color="blue">{channel.toUpperCase()}</Tag>
                ) : '---'
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                    <Button 
                        icon={<EditOutlined />}
                        onClick={() => handleEditAlert(record)}
                    >
                        Edit
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <div style={{ padding: '20px' }}>
            <Space style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Space>
                    <Button 
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={handleAddAlert}
                        style={{ marginRight: '8px' }}
                    >
                        Add Alert
                    </Button>
                    <RangePicker
                        style={{ width: 250 }}
                        onChange={setDateRangeFilter}
                        value={dateRangeFilter}
                    />
                    <Input.Search
                        placeholder="Search by budget, or message"
                        allowClear
                        style={{ width: 300 }}
                        onSearch={setSearchFilter}
                        onChange={e => setSearchFilter(e.target.value)}
                    />
                    <Button type="primary" icon={<FilterOutlined />} onClick={handleFilterButtonClick}>Filter Alerts</Button>
                </Space>
            </Space>
            <div style={{ marginBottom: '16px' }}>
                {(projectFilter || budgetFilter || dateRangeFilter) && (
                    <Space>
                        <strong>Active Filters:</strong>
                        {/* {projectFilter && (
                            <Tag closable onClose={() => handleRemoveFilter('project')}>
                                Project: {projects.find(p => p._id === projectFilter)?.name}
                            </Tag>
                        )} */}
                        {budgetFilter && (
                            <Tag closable onClose={() => handleRemoveFilter('budget')}>
                                Budget: {budgets.find(b => b._id === budgetFilter)?.name}
                            </Tag>
                        )}
                        {dateRangeFilter && dateRangeFilter.length === 2 && (
                            <Tag closable onClose={() => setDateRangeFilter(null)}>
                                Date Range: {moment(dateRangeFilter[0]).format('YYYY-MM-DD')} - {moment(dateRangeFilter[1]).format('YYYY-MM-DD')}
                            </Tag>
                        )}
                    </Space>
                )}
            </div>
            <Table
                columns={alertColumns}
                dataSource={filteredAlerts}
                loading={loading}
                rowKey="_id"
                scroll={{ x: 'max-content' }}
                pagination={{ pageSize: 10 }}
            />

            {/* Filter Modal */}
            <Modal
                title="Filter Alerts"
                open={isFilterModalVisible}
                onOk={handleFilterModalOk}
                onCancel={handleFilterModalCancel}
            >
                <Form form={filterForm} layout="vertical">
                    {/* <Form.Item name="project" label="Project">
                        <Select placeholder="Filter by Project" allowClear>
                            {projects.map(project => (
                                <Option key={project._id} value={project._id}>
                                    {project.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item> */}
                    <Form.Item name="budget" label="Budget">
                        <Select placeholder="Filter by Budget" allowClear>
                            {budgets.map(budget => (
                                <Option key={budget._id} value={budget._id}>
                                    {budget.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>

            {/* Create/Edit Alert Modal */}
            <Modal
                title={editingAlert ? 'Edit Alert' : 'Create New Alert'}
                open={isCreateEditModalVisible}
                onOk={handleCreateEditModalOk}
                onCancel={handleCreateEditModalCancel}
            >
                <Form form={createEditForm} layout="vertical">
                    <Form.Item
                        name="budgetId"
                        label="Budget"
                        rules={[{ required: true, message: 'Please select a budget!' }]}
                    >
                        <Select placeholder="Select a budget">
                            {budgets.map(budget => (
                                <Option key={budget._id} value={budget._id}>
                                    {budget.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    {/* <Form.Item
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
                    </Form.Item> */}
                    <Form.Item
                        name="currentSpendUSD"
                        label="Current Spend (USD)"
                        rules={[{ required: true, message: 'Please input current spend!', type: 'number' }]}
                    >
                        <Input type="number" />
                    </Form.Item>
                    <Form.Item
                        name="thresholdPercent"
                        label="Threshold (%)"
                        rules={[{ required: true, message: 'Please select a threshold!' }]}
                    >
                        <Select placeholder="Select threshold">
                            <Option value={0.25}>25%</Option>
                            <Option value={0.5}>50%</Option>
                            <Option value={0.75}>75%</Option>
                            <Option value={0.8}>80%</Option>
                            <Option value={0.9}>90%</Option>
                            <Option value={1.0}>100%</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="message"
                        label="Message"
                    >
                        <Input.TextArea rows={2} />
                    </Form.Item>
                    <Form.Item
                        name="notifiedChannels"
                        label="Notified Channel"
                    >
                        <Select
                            placeholder="Select notification channel"
                            options={[
                                { label: 'Slack', value: 'slack' },
                                { label: 'Discord', value: 'discord' },
                                { label: 'Email', value: 'email' },
                                { label: 'PagerDuty', value: 'pagerduty' },
                            ]}
                        />
                    </Form.Item>
                    <Form.Item
                        name="webhookUri"
                        label="Webhook URI"
                    >
                        <Input placeholder="Enter webhook URI (optional)" />
                    </Form.Item>
                    <Form.Item
                        name="messageTemplate"
                        label="Message Template"
                    >
                        <Input.TextArea rows={3} placeholder="Enter message template (optional, e.g., Alert! {{project_name}} budget reached {{threshold}}%.)" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default Alerts;
