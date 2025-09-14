import { Breadcrumb } from "antd";

const BreadcrumbComponent = ({ parent, child }) => {
    return (
        <Breadcrumb
            style={{
                margin: "16px 0",
            }}
        >
            <Breadcrumb.Item>Parent</Breadcrumb.Item>
            <Breadcrumb.Item>Child</Breadcrumb.Item>
        </Breadcrumb>
    );
};
export default BreadcrumbComponent;
