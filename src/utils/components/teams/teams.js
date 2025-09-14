import React, { useEffect, useState, useMemo } from 'react';
import { Table, Button, Space, Modal, Form, Input, message, Select, Tag } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, EyeOutlined } from '@ant-design/icons';
import axios from 'axios';

const { Option } = Select;

const dummyTeams = [
  {
    "_id": "team_ai",
    "name": "AI Team",
    "members": ["u_admin", "u_manager", "u_engineer", "u_viewer"],
    "createdAt": "2025-09-01T00:00:00Z"
  },
  {
    "_id": "team_research",
    "name": "Research Team",
    "members": ["u_manager", "u_engineer"],
    "createdAt": "2025-09-01T00:05:00Z"
  },
  {
    "_id": "team_ops",
    "name": "Ops Team",
    "members": ["u_viewer"],
    "createdAt": "2025-09-01T00:10:00Z"
  }
];

const Teams = () => {
    const [allTeams, setAllTeams] = useState([]);
    const [filteredTeams, setFilteredTeams] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isTeamModalVisible, setIsTeamModalVisible] = useState(false);
    const [isMembersModalVisible, setIsMembersModalVisible] = useState(false);
    const [editingTeam, setEditingTeam] = useState(null);
    const [viewingMembers, setViewingMembers] = useState([]);
    const [form] = Form.useForm();
    const [users, setUsers] = useState([]); // State to store all users

    // Filter state
    const [searchFilter, setSearchFilter] = useState('');

    // Dummy user data for demonstration
    const dummyUsers = [
        { _id: "u_admin", name: "Admin User", email: "john@example.com", role: "admin" },
        { _id: "u_manager", name: "Manager User", email: "rahul@example.com", role: "manager" },
        { _id: "u_engineer", name: "Engineer User", email: "aryan@example.com", role: "engineer" },
        { _id: "u_viewer", name: "Viewer User", email: "raj@example.com", role: "viewer" },
    ];

    useEffect(() => {
        setAllTeams(dummyTeams);
        setUsers(dummyUsers); // Initialize users with dummy data
    }, []);

    const applyFilters = useMemo(() => {
        let currentTeams = [...allTeams];

        if (searchFilter) {
            currentTeams = currentTeams.filter(team => 
                team.name.toLowerCase().includes(searchFilter.toLowerCase())
            );
        }

        return currentTeams;
    }, [allTeams, searchFilter]);

    useEffect(() => {
        setFilteredTeams(applyFilters);
    }, [applyFilters]);

    const handleAddTeam = () => {
        setEditingTeam(null);
        form.resetFields();
        setIsTeamModalVisible(true);
    };

    const handleEditTeam = (team) => {
        setEditingTeam(team);
        form.setFieldsValue({ ...team, members: team.members.map(memberId => memberId) });
        setIsTeamModalVisible(true);
    };

    const handleDeleteTeam = (teamId) => {
        Modal.confirm({
            title: 'Are you sure you want to delete this team?',
            onOk: () => {
                // In a real app, make API call to delete team
                setAllTeams(allTeams.filter(team => team._id !== teamId));
                message.success('Team deleted successfully.');
            },
        });
    };

    const handleViewMembers = (memberIds) => {
        const membersDetails = memberIds.map(memberId => users.find(user => user._id === memberId)).filter(Boolean);
        setViewingMembers(membersDetails);
        setIsMembersModalVisible(true);
    };

    const handleTeamModalOk = () => {
        form.validateFields().then(values => {
            if (editingTeam) {
                // Update team
                setAllTeams(allTeams.map(team => (team._id === editingTeam._id ? { ...team, ...values } : team)));
                message.success('Team updated successfully.');
            } else {
                // Add team
                setAllTeams([...allTeams, { _id: Date.now().toString(), ...values, createdAt: new Date().toISOString() }]);
                message.success('Team added successfully.');
            }
            setIsTeamModalVisible(false);
            form.resetFields();
        }).catch(info => {
            console.log('Validate Failed:', info);
        });
    };

    const teamColumns = [
        {
            title: 'Team Name',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Members Count',
            dataIndex: 'members',
            key: 'membersCount',
            render: (members) => members.length,
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                    <Button icon={<EyeOutlined />} onClick={() => handleViewMembers(record.members)}>View Members</Button>
                    <Button icon={<EditOutlined />} onClick={() => handleEditTeam(record)}>Edit</Button>
                    <Button icon={<DeleteOutlined />} danger onClick={() => handleDeleteTeam(record._id)}>Delete</Button>
                </Space>
            ),
        },
    ];

    const memberColumns = [
        {
            title: 'Member ID',
            dataIndex: 'member',
            key: 'member',
            render: (text) => text,
        },
    ];

  return (
        <div style={{ padding: '20px' }}>
           
            <Space style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={handleAddTeam}
                >
                    Add Team
                </Button>
                <Input.Search
                    placeholder="Search teams by name"
                    allowClear
                    style={{ width: 300 }}
                    onSearch={setSearchFilter}
                    onChange={e => setSearchFilter(e.target.value)}
                />
            </Space>
            <Table
                columns={teamColumns}
                dataSource={filteredTeams}
                loading={loading}
                rowKey="_id"
                pagination={false}
                scroll={{ x: 'max-content' }}
            />

            <Modal
                title={editingTeam ? 'Edit Team' : 'Add New Team'}
                open={isTeamModalVisible}
                onOk={handleTeamModalOk}
                onCancel={() => setIsTeamModalVisible(false)}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="name"
                        label="Team Name"
                        rules={[{ required: true, message: 'Please input the team name!' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="members"
                        label="Members"
                    >
                        <Select
                            mode="multiple"
                            placeholder="Select members"
                            style={{ width: '100%' }}
                            optionFilterProp="children"
                            filterOption={(input, option) =>
                                (option?.children[0] ?? '').toLowerCase().includes(input.toLowerCase()) ||
                                (option?.children[2]?.props?.children ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                        >
                            {users.map(user => (
                                <Option key={user._id} value={user._id}>
                                    {user.email} <Tag color="blue">{user.role}</Tag>
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>

            <Modal
                title="Team Members"
                open={isMembersModalVisible}
                onCancel={() => setIsMembersModalVisible(false)}
                footer={null}
            >
                <Table
                    columns={[
                        { title: 'Name', dataIndex: 'name', key: 'name' },
                        { title: 'Email', dataIndex: 'email', key: 'email' }
                    ]}
                    dataSource={viewingMembers}
                    rowKey="_id"
                    pagination={false}
                />
            </Modal>
    </div>
  );
};

export default Teams;
