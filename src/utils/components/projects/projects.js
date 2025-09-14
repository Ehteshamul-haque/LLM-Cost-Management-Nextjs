import React, { useEffect, useState, useMemo } from 'react';
import { Table, Button, Space, Modal, Form, Input, Select, message, Tag } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import axios from 'axios';

const { Option } = Select;

const dummyProjects = [
  {
    "_id": "proj_ecom",
    "name": "E-commerce Dashboard",
    "description": "Analytics and reporting dashboard for an online retail client.",
    "teamId": "team_ai",
    "status": "active",
    "createdAt": "2025-09-01T00:00:00Z"
  },
  {
    "_id": "proj_crm",
    "name": "CRM System",
    "description": "Customer relationship management tool with AI-driven lead scoring.",
    "teamId": "team_research",
    "status": "pending",
    "createdAt": "2025-09-01T00:05:00Z"
  },
  {
    "_id": "proj_cms",
    "name": "CMS Platform",
    "description": "Content management system with smart search and tagging.",
    "teamId": "team_ops",
    "status": "completed",
    "createdAt": "2025-09-01T00:10:00Z"
  },
  {
    "_id": "proj_support",
    "name": "AI Support Assistant",
    "description": "Automated support ticket triage and chatbot for customer service.",
    "teamId": "team_ai",
    "status": "active",
    "createdAt": "2025-09-01T00:15:00Z"
  },
  {
    "_id": "proj_finance",
    "name": "Financial Insights Tool",
    "description": "Finance dashboard with expense predictions and anomaly detection.",
    "teamId": "team_research",
    "status": "pending",
    "createdAt": "2025-09-01T00:20:00Z"
  }
];

const dummyTeams = [
    { "_id": "team_ai", "name": "AI Team" },
    { "_id": "team_research", "name": "Research Team" },
    { "_id": "team_ops", "name": "Ops Team" }
];

const Projects = () => {
    const [allProjects, setAllProjects] = useState([]);
    const [filteredProjects, setFilteredProjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [form] = Form.useForm();
    const [teams, setTeams] = useState([]); // State to store teams for dropdown

    // Filter states
    const [searchFilter, setSearchFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState(null);

    useEffect(() => {
        setAllProjects(dummyProjects);
        setTeams(dummyTeams); // Initialize teams with dummy data
    }, []);

    const applyFilters = useMemo(() => {
        let currentProjects = [...allProjects];

        if (searchFilter) {
            currentProjects = currentProjects.filter(project => 
                project.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
                project.description.toLowerCase().includes(searchFilter.toLowerCase())
            );
        }

        if (statusFilter) {
            currentProjects = currentProjects.filter(project => project.status === statusFilter);
        }

        return currentProjects;
    }, [allProjects, searchFilter, statusFilter]);

    useEffect(() => {
        setFilteredProjects(applyFilters);
    }, [applyFilters]);

    const handleAddProject = () => {
        setEditingProject(null);
        form.resetFields();
        setIsModalVisible(true);
    };

    const handleEditProject = (project) => {
        setEditingProject(project);
        form.setFieldsValue(project);
        setIsModalVisible(true);
    };

    const handleDeleteProject = (projectId) => {
        Modal.confirm({
            title: 'Are you sure you want to delete this project?',
            onOk: () => {
                setAllProjects(allProjects.filter(project => project._id !== projectId));
                message.success('Project deleted successfully.');
            },
        });
    };

    const handleModalOk = () => {
        form.validateFields().then(values => {
            if (editingProject) {
                setAllProjects(allProjects.map(project => (project._id === editingProject._id ? { ...project, ...values } : project)));
                message.success('Project updated successfully.');
            } else {
                setAllProjects([...allProjects, { _id: Date.now().toString(), ...values, createdAt: new Date().toISOString() }]);
                message.success('Project added successfully.');
            }
            setIsModalVisible(false);
            form.resetFields();
        }).catch(info => {
            console.log('Validate Failed:', info);
        });
    };

    const projectColumns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
        },
        {
            title: 'Team',
            dataIndex: 'teamId',
            key: 'teamId',
            render: (teamId) => teams.find(team => team._id === teamId)?.name || 'N/A',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                let color;
                if (status === 'active') color = 'green';
                else if (status === 'pending') color = 'volcano';
                else if (status === 'completed') color = 'blue';
                else color = 'red'; // archived
                return <Tag color={color}>{status.toUpperCase()}</Tag>;
            },
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                    <Button icon={<EditOutlined />} onClick={() => handleEditProject(record)}>Edit</Button>
                    <Button icon={<DeleteOutlined />} danger onClick={() => handleDeleteProject(record._id)}>Delete</Button>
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
                    onClick={handleAddProject}
                >
                    Add Project
                </Button>
                <Space>
                    <Input.Search
                        placeholder="Search projects by name or description"
                        allowClear
                        style={{ width: 300 }}
                        onSearch={setSearchFilter}
                        onChange={e => setSearchFilter(e.target.value)}
                    />
                    <Select
                        placeholder="Filter by Status"
                        allowClear
                        style={{ width: 150 }}
                        onChange={setStatusFilter}
                        value={statusFilter}
                    >
                        <Option value="active">Active</Option>
                        <Option value="pending">Pending</Option>
                        <Option value="completed">Completed</Option>
                        <Option value="archived">Archived</Option>
                    </Select>
                </Space>
            </Space>
            <Table
                columns={projectColumns}
                dataSource={filteredProjects}
                loading={loading}
                rowKey="_id"
                scroll={{ x: 'max-content' }}
            />

            <Modal
                title={editingProject ? 'Edit Project' : 'Add New Project'}
                open={isModalVisible}
                onOk={handleModalOk}
                onCancel={() => setIsModalVisible(false)}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="name"
                        label="Project Name"
                        rules={[{ required: true, message: 'Please input the project name!' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="description"
                        label="Description"
                    >
                        <Input.TextArea rows={3} />
                    </Form.Item>
                    <Form.Item
                        name="teamId"
                        label="Team"
                        rules={[{ required: true, message: 'Please select a team!' }]}
                    >
                        <Select placeholder="Select a team">
                            {teams.map(team => (
                                <Option key={team._id} value={team._id}>
                                    {team.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="status"
                        label="Status"
                        rules={[{ required: true, message: 'Please select a status!' }]}
                    >
                        <Select placeholder="Select a status">
                            <Option value="active">Active</Option>
                            <Option value="pending">Pending</Option>
                            <Option value="completed">Completed</Option>
                            <Option value="archived">Archived</Option>
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default Projects;
