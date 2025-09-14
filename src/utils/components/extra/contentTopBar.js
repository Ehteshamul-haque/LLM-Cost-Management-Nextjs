import { Breadcrumb, Button, Dropdown, Space, Typography } from "antd";
import BreadcrumbComponent from "./breadcrumb";
import {
    DownOutlined,
    HomeOutlined,
    LogoutOutlined,
    ProfileOutlined,
    UserAddOutlined,
    UserOutlined,
} from "@ant-design/icons";
import { signOut } from "next-auth/react";
import { MenuProps } from "antd";
import Link from "next/link";
import { capitalizeWords } from "../../helpers/helper";
import { useRouter } from "next/navigation";

const ContentTopBar = ({
    userSession,
    breadcrumbs,
    breadcrumbClick,
    componentHeading,
}) => {
    const { user } = userSession;
    const router = useRouter();
    const items = [
        {
            label: "Visit Profile",
            key: "profile",
            icon: <ProfileOutlined />,
            onClick: (e) => {
                router.push("profile");
                breadcrumbClick("profile");
            },
        },
        {
            label: "Logout",
            key: "logout",
            danger: true,
            icon: <LogoutOutlined />,
            onClick: () => signOut(),
        },
    ];
    const handleUserMenuClick = (e) => {
        console.log(e);
    };
    const menuProps = {
        items,
        // onClick: handleUserMenuClick,
    };

    const breadCrumbHomeCondition =
        breadcrumbs.length <= 1 && breadcrumbs.length > 0
            ? breadcrumbs[0].includes("home")
                ? false
                : true
            : true;
    return (
        <>
            <div
                className="flex justify-between items-center py-4"
                style={{ margin: "0px 16px" }}
            >
                <>
                    <Breadcrumb>
                        <Breadcrumb.Item>
                            <HomeOutlined />
                        </Breadcrumb.Item>
                        {breadcrumbs &&
                            breadCrumbHomeCondition &&
                            breadcrumbs.map((breadCrumb, key) => {
                                return (
                                    <Breadcrumb.Item key={key}>
                                        <Link
                                            href={
                                                breadcrumbs[
                                                    breadcrumbs.length - 1
                                                ]
                                            } // Don't change it as we don't have routes more then single path as of now
                                            onClick={() =>
                                                breadcrumbClick(
                                                    breadcrumbs[
                                                        breadcrumbs.length - 1
                                                    ]
                                                )
                                            }
                                        >
                                            {capitalizeWords(breadCrumb)}
                                        </Link>
                                    </Breadcrumb.Item>
                                );
                            })}
                    </Breadcrumb>
                </>
                <div className="max-w-3xl mx-auto px-4">
                    <h1 className="text-2xl font-bold text-center">
                        {/* {capitalizeWords(componentHeading)} */}
                    </h1>
                    {/* <p className="mb-6 text-center">
                        Fill in the details below to create a new creative campaign.
                    </p> */}
                </div>
                <div>
                    <Space>
                        <Dropdown.Button
                            menu={menuProps}
                            placement="bottom"
                            icon={<DownOutlined />}
                        >
                            <Typography>
                                <UserOutlined /> {capitalizeWords(user.name) ?? ""}
                            </Typography>
                        </Dropdown.Button>
                    </Space>
                </div>
            </div>
        </>
    );
};

export default ContentTopBar;
