import React, { useEffect, useState, useMemo } from 'react';
import { Table, Button, Space, Modal, Form, Input, Select, message, Tag, DatePicker, Switch } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, MinusCircleOutlined, FilterOutlined } from '@ant-design/icons';
import moment from 'moment';

const { Option } = Select;
const { RangePicker } = DatePicker;

const dummyBudgets = [
  {
    "_id": "budget_ecom",
    "projectId": "proj_ecom",
    "providerId": "prov_openai",
    "amountUSD": 500,
    "period": "monthly",
    "startDate": "2025-09-01T00:00:00Z",
    "endDate": "2025-09-30T23:59:59Z",
    "alerts": [
      { "threshold": 0.8, "triggered": false, "notify": true },
      { "threshold": 1.0, "triggered": false, "notify": false }
    ],
    "createdAt": "2025-09-01T00:00:00Z"
  },
  {
    "_id": "budget_crm",
    "projectId": "proj_crm",
    "providerId": "prov_anthropic",
    "amountUSD": 1000,
    "period": "monthly",
    "startDate": "2025-09-01T00:00:00Z",
    "endDate": "2025-09-30T23:59:59Z",
    "alerts": [
      { "threshold": 0.5, "triggered": false, "notify": true },
      { "threshold": 0.9, "triggered": false, "notify": true }
    ],
    "createdAt": "2025-09-01T00:05:00Z"
  },
  {
    "_id": "budget_cms",
    "projectId": "proj_cms",
    "providerId": "prov_google",
    "amountUSD": 300,
    "period": "monthly",
    "startDate": "2025-09-01T00:00:00Z",
    "endDate": "2025-09-30T23:59:59Z",
    "alerts": [
      { "threshold": 0.75, "triggered": false, "notify": true }
    ],
    "createdAt": "2025-09-01T00:10:00Z"
  }
];

const dummyProjects = [
  { "_id": "proj_ecom", "name": "E-commerce Dashboard" },
  { "_id": "proj_crm", "name": "CRM System" },
  { "_id": "proj_cms", "name": "CMS Platform" },
  { "_id": "proj_support", "name": "AI Support Assistant" },
  { "_id": "proj_finance", "name": "Financial Insights Tool" }
];

const dummyProviders = [
  { "_id": "prov_openai", "name": "openai" },
  { "_id": "prov_anthropic", "name": "anthropic" },
  { "_id": "prov_google", "name": "google" },
  { "_id": "prov_perplexity", "name": "perplexity" }
];

const Budgets = () => {
    const [allBudgets, setAllBudgets] = useState([]);
    const [filteredBudgets, setFilteredBudgets] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [editingBudget, setEditingBudget] = useState(null);
    const [form] = Form.useForm();
    const [filterForm] = Form.useForm(); // Form for filter modal
    const [projects, setProjects] = useState([]);
    const [providers, setProviders] = useState([]);

    // Filter states
    const [searchFilter, setSearchFilter] = useState('');
    const [projectFilter, setProjectFilter] = useState(null);
    const [providerFilter, setProviderFilter] = useState(null);
    const [periodFilter, setPeriodFilter] = useState(null);
    const [dateRangeFilter, setDateRangeFilter] = useState(null);

    useEffect(() => {
        setAllBudgets(dummyBudgets);
        setProjects(dummyProjects);
        setProviders(dummyProviders);

        // Set initial values for filter form if any are already applied
        filterForm.setFieldsValue({
            project: projectFilter,
            provider: providerFilter,
            period: periodFilter,
        });
    }, []);

    const applyFilters = useMemo(() => {
        let currentBudgets = [...allBudgets];

        if (searchFilter) {
            currentBudgets = currentBudgets.filter(budget => {
                const projectName = projects.find(p => p._id === budget.projectId)?.name || '';
                const providerName = providers.find(p => p._id === budget.providerId)?.name || '';
                return projectName.toLowerCase().includes(searchFilter.toLowerCase()) ||
                       providerName.toLowerCase().includes(searchFilter.toLowerCase());
            });
        }

        if (projectFilter) {
            currentBudgets = currentBudgets.filter(budget => budget.projectId === projectFilter);
        }

        if (providerFilter) {
            currentBudgets = currentBudgets.filter(budget => budget.providerId === providerFilter);
        }

        if (periodFilter) {
            currentBudgets = currentBudgets.filter(budget => budget.period === periodFilter);
        }

        if (dateRangeFilter && dateRangeFilter.length === 2) {
            const [startDate, endDate] = dateRangeFilter;
            currentBudgets = currentBudgets.filter(budget => {
                const budgetStartDate = moment(budget.startDate);
                const budgetEndDate = moment(budget.endDate);
                return budgetStartDate.isBetween(startDate, endDate, 'day', '[]') ||
                       budgetEndDate.isBetween(startDate, endDate, 'day', '[]');
            });
        }

        return currentBudgets;
    }, [allBudgets, searchFilter, projectFilter, providerFilter, periodFilter, dateRangeFilter, projects, providers]);

    useEffect(() => {
        setFilteredBudgets(applyFilters);
    }, [applyFilters]);

    const handleAddBudget = () => {
        setEditingBudget(null);
        form.resetFields();
        setIsModalVisible(true);
    };

    const handleEditBudget = (budget) => {
        setEditingBudget(budget);
        form.setFieldsValue({
            ...budget,
            dateRange: [moment(budget.startDate), moment(budget.endDate)],
            alerts: budget.alerts.map(alert => ({ threshold: alert.threshold, notify: alert.notify }))
        });
        setIsModalVisible(true);
    };

    const handleDeleteBudget = (budgetId) => {
        Modal.confirm({
            title: 'Are you sure you want to delete this budget?',
            onOk: () => {
                setAllBudgets(allBudgets.filter(budget => budget._id !== budgetId));
                message.success('Budget deleted successfully.');
            },
        });
    };

    const handleModalOk = () => {
        form.validateFields().then(values => {
            const newBudget = {
                ...values,
                startDate: values.dateRange[0].toISOString(),
                endDate: values.dateRange[1].toISOString(),
                alerts: values.alerts.map(alert => ({ threshold: alert.threshold, triggered: false, notify: alert.notify || false }))
            };
            delete newBudget.dateRange; // Remove the dateRange field

            if (editingBudget) {
                setAllBudgets(allBudgets.map(budget => (budget._id === editingBudget._id ? { ...budget, ...newBudget } : budget)));
                message.success('Budget updated successfully.');
            } else {
                setAllBudgets([...allBudgets, { _id: Date.now().toString(), ...newBudget, createdAt: new Date().toISOString() }]);
                message.success('Budget added successfully.');
            }
            setIsModalVisible(false);
            form.resetFields();
        }).catch(info => {
            console.log('Validate Failed:', info);
        });
    };

    const handleFilterButtonClick = () => {
        filterForm.setFieldsValue({
            project: projectFilter,
            provider: providerFilter,
            period: periodFilter,
        });
        setIsFilterModalVisible(true);
    };

    const handleFilterModalOk = () => {
        filterForm.validateFields().then(values => {
            setProjectFilter(values.project);
            setProviderFilter(values.provider);
            setPeriodFilter(values.period);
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
        else if (filterType === 'provider') setProviderFilter(null);
        else if (filterType === 'period') setPeriodFilter(null);
    };

    const budgetColumns = [
        {
            title: 'Project',
            dataIndex: 'projectId',
            key: 'projectId',
            render: (projectId) => projects.find(p => p._id === projectId)?.name || 'N/A',
        },
        {
            title: 'Provider',
            dataIndex: 'providerId',
            key: 'providerId',
            render: (providerId) => providers.find(p => p._id === providerId)?.name || 'N/A',
        },
        {
            title: 'Amount (USD)',
            dataIndex: 'amountUSD',
            key: 'amountUSD',
            render: (amount) => `$${amount.toFixed(2)}`,
        },
        {
            title: 'Period',
            dataIndex: 'period',
            key: 'period',
            render: (period) => <Tag color="blue">{period.toUpperCase()}</Tag>,
        },
        {
            title: 'Start Date',
            dataIndex: 'startDate',
            key: 'startDate',
            render: (date) => moment(date).format('YYYY-MM-DD'),
        },
        {
            title: 'End Date',
            dataIndex: 'endDate',
            key: 'endDate',
            render: (date) => moment(date).format('YYYY-MM-DD'),
        },
        {
            title: 'Alert Notify',
            dataIndex: 'alerts',
            key: 'alerts',
            render: (alerts) => {
                if (!alerts || alerts.length === 0) {
                    return '---';
                }
                const notifiedAlerts = alerts.filter(alert => alert.notify);
                if (notifiedAlerts.length > 0) {
                    const firstNotifiedAlert = notifiedAlerts[0];
                    return <Tag color="orange">Notify ({firstNotifiedAlert.threshold * 100}%)</Tag>;
                } else {
                    return <Tag>No Notify</Tag>;
                }
            },
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                    <Button icon={<EditOutlined />} onClick={() => handleEditBudget(record)}>Edit</Button>
                    <Button icon={<DeleteOutlined />} danger onClick={() => handleDeleteBudget(record._id)}>Delete</Button>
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
                    onClick={handleAddBudget}
                >
                    Add Budget
                </Button>
                <Space>
                    <RangePicker
                        style={{ width: 250 }}
                        onChange={setDateRangeFilter}
                        value={dateRangeFilter}
                    />
                    <Input.Search
                        placeholder="Search by project or provider"
                        allowClear
                        style={{ width: 250 }}
                        onSearch={setSearchFilter}
                        onChange={e => setSearchFilter(e.target.value)}
                    />
                    <Button type="primary" icon={<FilterOutlined /> } onClick={handleFilterButtonClick}>Filter Budget</Button>
                </Space>
            </Space>
            <div style={{ marginBottom: '16px' }}>
                {(projectFilter || providerFilter || periodFilter) && (
                    <Space>
                        <strong>Active Filters:</strong>
                        {projectFilter && (
                            <Tag closable onClose={() => handleRemoveFilter('project')}>
                                Project: {projects.find(p => p._id === projectFilter)?.name}
                            </Tag>
                        )}
                        {providerFilter && (
                            <Tag closable onClose={() => handleRemoveFilter('provider')}>
                                Provider: {providers.find(p => p._id === providerFilter)?.name}
                            </Tag>
                        )}
                        {periodFilter && (
                            <Tag closable onClose={() => handleRemoveFilter('period')}>
                                Period: {periodFilter}
                            </Tag>
                        )}
                    </Space>
                )}
            </div>
            <Table
                columns={budgetColumns}
                dataSource={filteredBudgets}
                loading={loading}
                rowKey="_id"
                scroll={{ x: 'max-content' }}
                pagination={{ pageSize: 10 }}
            />

            <Modal
                title={editingBudget ? 'Edit Budget' : 'Add New Budget'}
                open={isModalVisible}
                onOk={handleModalOk}
                onCancel={() => setIsModalVisible(false)}
            >
                <Form form={form} layout="vertical">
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
                        name="providerId"
                        label="Provider"
                    >
                        <Select placeholder="Select a provider" allowClear>
                            {providers.map(provider => (
                                <Option key={provider._id} value={provider._id}>
                                    {provider.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="amountUSD"
                        label="Amount (USD)"
                        rules={[{ required: true, message: 'Please input the budget amount!', type: 'number' }]}
                    >
                        <Input type="number" />
                    </Form.Item>
                    <Form.Item
                        name="period"
                        label="Period"
                        rules={[{ required: true, message: 'Please select a period!' }]}
                    >
                        <Select placeholder="Select a period">
                            <Option value="daily">Daily</Option>
                            <Option value="monthly">Monthly</Option>
                            <Option value="yearly">Yearly</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="dateRange"
                        label="Start and End Dates"
                        rules={[{ required: true, message: 'Please select start and end dates!' }]}
                    >
                        <RangePicker style={{ width: '100%' }} />
                    </Form.Item>
                </Form>
            </Modal>

            {/* Filter Modal */}
            <Modal
                title="Filter Budgets"
                open={isFilterModalVisible}
                onOk={handleFilterModalOk}
                onCancel={handleFilterModalCancel}
            >
                <Form form={filterForm} layout="vertical">
                    <Form.Item name="project" label="Project">
                        <Select placeholder="Filter by Project" allowClear>
                            {projects.map(project => (
                                <Option key={project._id} value={project._id}>
                                    {project.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item name="provider" label="Provider">
                        <Select placeholder="Filter by Provider" allowClear>
                            {providers.map(provider => (
                                <Option key={provider._id} value={provider._id}>
                                    {provider.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item name="period" label="Period">
                        <Select placeholder="Filter by Period" allowClear>
                            <Option value="daily">Daily</Option>
                            <Option value="monthly">Monthly</Option>
                            <Option value="yearly">Yearly</Option>
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default Budgets;
