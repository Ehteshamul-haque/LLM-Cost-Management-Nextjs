import { Card, Col, Row, Typography, List, Divider, Tag } from "antd";
import { GlobalOutlined } from "@ant-design/icons";
import { millify } from 'millify';

const { Title, Text } = Typography;

const dummyProviders = [
  {
    "_id": "prov_openai",
    "name": "openai",
    "metadata": {
      "models": [
        { "id": "gpt-4o", "pricing": { "input": 0.000005, "output": 0.000015 }, "tokensPerMinute": 200000 },
        { "id": "gpt-3.5-turbo", "pricing": { "input": 0.0000015, "output": 0.000002 }, "tokensPerMinute": 300000 }
      ],
      "homepage": "https://openai.com"
    },
    "createdAt": "2025-09-01T00:00:00Z"
  },
  {
    "_id": "prov_anthropic",
    "name": "anthropic",
    "metadata": {
      "models": [
        { "id": "claude-3-opus", "pricing": { "input": 0.000015, "output": 0.000075 }, "tokensPerMinute": 100000 },
        { "id": "claude-3-haiku", "pricing": { "input": 0.0000025, "output": 0.000005 }, "tokensPerMinute": 200000 }
      ],
      "homepage": "https://anthropic.com"
    },
    "createdAt": "2025-09-01T00:00:00Z"
  },
  {
    "_id": "prov_google",
    "name": "google",
    "metadata": {
      "models": [
        { "id": "gemini-pro", "pricing": { "input": 0.000002, "output": 0.000004 }, "tokensPerMinute": 250000 },
        { "id": "gemini-nano", "pricing": { "input": 0.000001, "output": 0.000002 }, "tokensPerMinute": 500000 }
      ],
      "homepage": "https://ai.google"
    },
    "createdAt": "2025-09-01T00:00:00Z"
  },
  {
    "_id": "prov_perplexity",
    "name": "perplexity",
    "metadata": {
      "models": [
        { "id": "perplexity-rag", "pricing": { "input": 0.00001, "output": 0.00002 }, "tokensPerMinute": 50000 }
      ],
      "homepage": "https://perplexity.ai"
    },
    "createdAt": "2025-09-01T00:00:00Z"
  }
];

const Providers = () => {
  return (
    <div style={{ padding: '20px', background: '#f0f2f5' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: '40px', color: '#333' }}>LLM Providers</Title>
      <Row gutter={[24, 24]} justify="center">
        {dummyProviders.map(provider => (
          <Col key={provider._id} xs={24} sm={24} md={12} lg={12} xl={12}>
            <Card
              className="provider-card"
              title={<Title level={4} style={{ textAlign: 'center', color: '#1890ff', margin: 0 }}>{provider.name.toUpperCase()}</Title>}
              bordered={false}
              hoverable
              style={{
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s ease',
              }}
              headStyle={{ backgroundColor: '#e6f7ff', borderBottom: '1px solid #bae7ff' }}
              bodyStyle={{ padding: '24px' }}
            >
              <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center' }}>
                <GlobalOutlined style={{ marginRight: '8px', color: '#1890ff' }} />
                <Text strong>Homepage:</Text>{" "}
                <a href={provider.metadata.homepage} target="_blank" rel="noopener noreferrer" style={{ marginLeft: 'auto', color: '#1890ff' }}>
                  <Text underline>{provider.metadata.homepage}</Text>
                </a>
              </div>
              <Divider orientation="left" plain style={{ margin: '24px 0', borderColor: '#d9d9d9' }}>
                <Text strong style={{ color: '#595959' }}>Models</Text>
              </Divider>
              <List
                itemLayout="vertical"
                dataSource={provider.metadata.models}
                renderItem={model => (
                  <List.Item style={{ marginBottom: '16px', padding: '0' }}>
                    <Tag color="blue" style={{ fontSize: '14px', padding: '4px 8px' }}>{model.id}</Tag><br/>
                    <Text type="secondary">Input: ${millify(model.pricing.input)} per token</Text><br/>
                    <Text type="secondary">Output: ${millify(model.pricing.output)} per token</Text><br/>
                    <Text type="secondary">TPM: {millify(model.tokensPerMinute)}</Text>
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Providers;
