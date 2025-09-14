import { getSession, signOut, useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { Layout, Menu } from "antd";
import {
    ClusterOutlined,
    HomeOutlined,
    ProfileOutlined,
    TeamOutlined,
    ProjectOutlined,
    LineChartOutlined,
    KeyOutlined,
    DollarOutlined,
    AlertOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import FooterComp from "@/utils/components/footer";
import ContentTopBar from "@/utils/components/extra/contentTopBar";
import UserManagement from "@/utils/components/users/UserManagement";
import Providers from "@/utils/components/providers/providers";
import Teams from "@/utils/components/teams/teams";
import Projects from "@/utils/components/projects/projects";
import Keys from "@/utils/components/keys/keys";
import UsageRecords from "@/utils/components/usageRecords/usageRecords";
import Budgets from "@/utils/components/budgets/budgets";
import Alerts from "@/utils/components/alerts/alerts";
import Analytics from "@/utils/components/home/analytics";
const { Header, Content, Footer, Sider } = Layout;

export const getServerSideProps = async (context) => {
    const userSession = await getSession(context);
    console.log('userSession', userSession, '===')
    // console.log(userSession);
    if (!userSession) {
        return {
            redirect: {
                destination: "/login",
                permanent: true, // or true for permanent redirect
            },
        };
    }
    return {
        props: {
            userSession,
        },
    };
};

const fetchComponent = (key, userSession) => {
    const componentsObject = {
        home: <Analytics />,
        "providers": <Providers props={userSession}/>,
        users: <UserManagement />,
        teams: <Teams />,
        projects: <Projects />,
        keys: <Keys />,
        usageRecords: <UsageRecords />,
        budgets: <Budgets />,
        alerts: <Alerts />,
    };
    return componentsObject[key] ?? componentsObject["default"];
};

const App = ({ userSession }) => {
    const router = useRouter();
    const [content, setContent] = useState(
        fetchComponent(router?.query?.index ?? "", userSession)
    );
    const [key, setKey] = useState(
        router.asPath.includes("home") ? "home" : router?.query?.index ?? ""
    );
    const [breadcrumbs, setBreadcrumbs] = useState("");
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
        getItem("Home", "home", <HomeOutlined />),
        getItem("Providers", "providers", <ClusterOutlined />), 
        userSession?.user?.isSuperAdmin && getItem("User", "users", <ProfileOutlined />),
        getItem("Teams", "teams", <TeamOutlined />),
        getItem("Projects", "projects", <ProjectOutlined />),
        getItem("Keys", "keys", <KeyOutlined />),
        getItem("Usage Records", "usageRecords", <LineChartOutlined />),
        getItem("Budgets", "budgets", <DollarOutlined />),
        getItem("Alerts", "alerts", <AlertOutlined />),
    ];

    const handleMenuClick = (e) => {
        // Child Click check
        if (e.keyPath.length > 1) {
            let menuItemPath = e.keyPath.reverse();
            // console.log(menuItemPath);
            setBreadcrumbs(menuItemPath);
        } else {
            setBreadcrumbs(e.keyPath);
        }
        setKey(e.key); //Set clicked key as current key
        setContent(fetchComponent(e.key)); // Set Content as Per menu item clicked
        router.push(`/${e.key}`); // Change the route accordingly
    };

    const breadcrumbClick = (type) => {
        setKey(type);
        setBreadcrumbs([type]);
        setContent(fetchComponent(type));
    };

    return (
        <Layout
            style={{
                minHeight: "100vh",
            }}
        >
            <Sider
                collapsible
                collapsed={collapsed}
                onCollapse={(value) => setCollapsed(value)}
            >
                <div className="demo-logo-vertical" />
                <Menu
                    selectedKeys={[key]}
                    theme="dark"
                    onClick={handleMenuClick}
                    defaultSelectedKeys={["1"]}
                    mode="inline"
                    items={items}
                />
            </Sider>
            <Layout>
                <Content
                    style={{
                        margin: "0 16px",
                    }}
                >
                    <ContentTopBar
                        userSession={userSession}
                        breadcrumbs={breadcrumbs}
                        breadcrumbClick={breadcrumbClick}
                        componentHeading={key}
                    />
                    {content}
                </Content>
                <FooterComp />
            </Layout>
        </Layout>
    );
};
export default App;
