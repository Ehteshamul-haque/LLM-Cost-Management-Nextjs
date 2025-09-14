import React, { useState } from "react";
import {
    FileOutlined,
    PieChartOutlined,
    SoundOutlined,
    TeamOutlined,
    UserOutlined,
} from "@ant-design/icons";
import { Button, Layout, Menu, Typography } from "antd";
const { Sider } = Layout;
import Link from "next/link";

const Menubar = ({ handleContent }) => {
    const [key, setKey] = useState("home");
    const [collapsed, setCollapsed] = useState(false);

    function getItem(label, key, icon, children) {
        return {
            key,
            icon,
            children,
            label,
        };
    }
    const items = [
        getItem(<Link href="/">Home</Link>, "home", <PieChartOutlined />),
        getItem("Publishers", "publishers", <PieChartOutlined />),
        getItem(<Link href="/campaigns/">Campaigns</Link>, "campaigns", <SoundOutlined />),
        getItem("Ceratives", "creatives", <UserOutlined />),
        getItem("Sync", "sync", <TeamOutlined />),
    ];

    const componentsObject = {
        home: <PieChartOutlined />,
        publishers: <PieChartOutlined />,
        campaigns: <SoundOutlined />,
        creatives: <UserOutlined />,
        sync: <TeamOutlined />,
        file: <FileOutlined />,
    };

    const handleManuClick = (e) => {
        setKey(e.key);
        // console.log(e, "handleManuClick");
    };

    return (
        <>
            <Sider collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)}>
                <div className="demo-logo-vertical" />
                <Menu
                    selectedKeys={[key]}
                    theme="dark"
                    onClick={handleManuClick}
                    defaultSelectedKeys={["1"]}
                    mode="inline"
                    items={items}
                />
            </Sider>
        </>
    );
};

export default Menubar;
