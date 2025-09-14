import { EditOutlined, FileAddFilled, PlusOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Col, DatePicker, Drawer, Form, Input, Row, Select, Space, Table, Tag } from "antd";
import { useState } from "react";
import CampaignForm from "./campaigns/campaignFrom";

const CampaignComponent = () => {
    const [open, setOpen] = useState(false);
    const [isEditForm, setIsEditForm] = useState(false);
    const showDrawer = (data) => {
        console.log(data);
        setOpen(true);
    };
    const onClose = () => {
        setOpen(false);
    };
    const columns = [
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
            render: (text) => <a>{text}</a>,
        },
        {
            title: "Age",
            dataIndex: "age",
            key: "age",
        },
        {
            title: "Address",
            dataIndex: "address",
            key: "address",
        },
        {
            title: "Tags",
            key: "tags",
            dataIndex: "tags",
            render: (_, { tags }) => (
                <>
                    {tags.map((tag) => {
                        let color = tag.length > 5 ? "geekblue" : "green";
                        if (tag === "loser") {
                            color = "volcano";
                        }
                        return (
                            <Tag color={color} key={tag}>
                                {tag.toUpperCase()}
                            </Tag>
                        );
                    })}
                </>
            ),
        },
        {
            title: "Action",
            key: "action",
            render: (_, record) => (
                <Space size="middle">
                    <Button
                        type="text"
                        onClick={() => showDrawer(record._id)}
                        icon={<EditOutlined />}
                    />
                </Space>
            ),
        },
    ];
    const data = [
        {
            key: "1",
            name: "John Brown",
            age: 32,
            address: "New York No. 1 Lake Park",
            tags: ["nice", "developer"],
        },
        {
            key: "2",
            name: "Jim Green",
            age: 42,
            address: "London No. 1 Lake Park",
            tags: ["loser"],
        },
        {
            key: "3",
            name: "Joe Black",
            age: 32,
            address: "Sydney No. 1 Lake Park",
            tags: ["cool", "teacher"],
        },
    ];
    return (
        <>
            <Row>
                <Col span={24}>
                    <div className="flex justify-between items-center mb-5">
                        <Button type="primary" icon={<PlusOutlined />}>
                            Creative
                        </Button>
                        <Input.Search
                            placeholder="Search Campaigns"
                            allowClear
                            size="large"
                            enterButton
                            onChange={(e) => {
                                //when search is clear automatically call search
                                if (e.target.value.length === 0) {
                                    // setSearch(e.target.value);
                                }
                            }}
                            onPressEnter={(e) => {
                                //call search on enter key press
                                // setSearch(e.target.value);
                            }}
                            onSearch={(value) => {
                                //call search on search button press
                                // setSearch(value);
                            }}
                            style={{ width: "450px" }}
                        />
                    </div>
                </Col>
            </Row>
            <Table columns={columns} dataSource={data} style={{ marginTop: "10px" }} />;
            <Drawer
                title="Create New Campaign"
                width={720}
                onClose={onClose}
                open={open}
                styles={{
                    body: {
                        paddingBottom: 80,
                    },
                }}
                extra={
                    <Space>
                        {/* <Button onClick={onClose}>Cancel</Button>
                        <Button onClick={onClose} type="primary">
                            Submit
                        </Button> */}
                    </Space>
                }
            >
                <CampaignForm />
            </Drawer>
        </>
    );
};
export default CampaignComponent;
