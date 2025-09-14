import { Button, Card, Col, Divider, Form, Input, Row, Table } from "antd";
import UserAddForm from "./userAddForm";

const UserComponent = () => {
    return (
        <Row>
            <Col span={9}>
                <Card title="Create New Users">
                    <UserAddForm />
                </Card>
            </Col>
            <Col span={14} offset={1}>
                <Table />
            </Col>
        </Row>
    );
};

export default UserComponent;
