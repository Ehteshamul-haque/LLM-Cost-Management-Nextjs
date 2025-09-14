import { LoginOutlined } from "@ant-design/icons";
import { Button, Form, Image, Input, Space, message } from "antd";
import { signIn } from "next-auth/react";
import { useRouter } from "next/router";
import { useState } from "react";

const LoginForm = () => {
    const [form] = Form.useForm();
    const [loginText, setLoginText] = useState("Sign In");
    const [loading, setLoading] = useState(false);
    const [messageApi, contextHolder] = message.useMessage();

    const router = useRouter();
    const handleLogin = async (data) => {
        setLoginText("Processing...");
        setLoading(true);
        let response = await signIn("credentials", {
            email: data.email,
            password: data.password,
            redirect: false,
        });
        if (!response?.error) {
            router.push("/home");
        } else {
            messageApi.error("Incorrect login");
            setLoading(false);
            setLoginText("Sign In");
        }

        console.log({ response });
    };

    return (
        <div className="min-h-screen flex items-center justify-center w-full dark:bg-gray-950">
            {contextHolder}
            <div className="bg-white dark:bg-gray-900 shadow-md rounded-lg px-8 py-6 max-w-md">
                <h1 className="text-2xl font-bold text-center mb-4 dark:text-gray-200">
                    Welcome Back! 🕵️
                </h1>
                <Form
                    name="admin login"
                    layout="vertical"
                    style={{ minWidth: 300 }}
                    // labelCol={{ span: 6 }}
                    // wrapperCol={{ span: 16 }}
                    onFinish={handleLogin}
                >
                    <div className="mb-4">
                        <Form.Item
                            label={
                                <label
                                    for="email"
                                    className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                                >
                                    Your Email :
                                </label>
                            }
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                            name="email"
                            rules={[
                                {
                                    required: true,
                                    message: "Please input your email!",
                                },
                                {
                                    type: 'email',
                                    message: 'The input is not valid E-mail!',
                                },
                            ]}
                        >
                            <Input
                                placeholder="Enter Your Email"
                                className="shadow-sm rounded-md w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </Form.Item>
                    </div>
                    <div className="mb-4">
                        <Form.Item
                            label={
                                <label
                                    for="email"
                                    className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                                >
                                    Your Password :
                                </label>
                            }
                            name="password"
                            rules={[
                                {
                                    required: true,
                                    message: "Please input your password!",
                                },
                            ]}
                        >
                            <Input.Password
                                placeholder="Enter your password"
                                className="shadow-sm rounded-md w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </Form.Item>
                    </div>
                    <Form.Item className="flex justify-center">
                        <Button
                            type="primary"
                            htmlType="submit"
                            className="bg-indigo-500"
                            loading={loading}
                            icon={<LoginOutlined />}
                        >
                            {loginText}
                        </Button>
                    </Form.Item>
                </Form>
            </div>
        </div>
    );
};

export default LoginForm;
