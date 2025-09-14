import { Button, Form, Input } from "antd";
const UserAddForm = () => {
    return (
        <Form labelCol={{ span: 8 }} size="large" wrapperCol={{ span: 16 }} layout="horizontal">
            <Form.Item
                name="nickname"
                label="Name"
                // tooltip="What do you want others to call you?"
                rules={[
                    {
                        required: true,
                        message: "Please input Name!",
                        whitespace: true,
                    },
                ]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                name="email"
                label="E-mail"
                // tooltip="What do you want others to call you?"
                rules={[
                    {
                        required: true,
                        message: "Please input Email!",
                        whitespace: true,
                    },
                ]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                name="password"
                label="Password"
                // tooltip="What do you want others to call you?"
                rules={[
                    {
                        required: true,
                        message: "Please input Password!",
                        whitespace: true,
                    },
                ]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                name="revenueShare"
                label="Revenue Share"
                // tooltip="What do you want others to call you?"
                rules={[
                    {
                        required: true,
                        message: "Please input Revenue Share!",
                        whitespace: true,
                    },
                ]}
            >
                <Input type="number" />
            </Form.Item>
            <Form.Item wrapperCol={{ span: 16, offset: 8 }} style={{ marginTop: "10px" }}>
                <Button type="primary" htmlType="submit">
                    Save Details
                </Button>
                <Button htmlType="reset" style={{ marginLeft: "5px" }}>
                    Reset
                </Button>
            </Form.Item>
        </Form>
    );
};
export default UserAddForm;
