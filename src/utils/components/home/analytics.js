import React, { useState, useEffect, useMemo } from 'react';
import { Card, Col, Row, Statistic, Typography, DatePicker, Space, Tag } from 'antd';
import { Line, Bar } from '@ant-design/charts';
import moment from 'moment';

const { Title } = Typography;
const { RangePicker } = DatePicker;

// Dummy Data (similar to what's used in other components, but aggregated/simplified for analytics)
const dummyUsers = [
    { _id: 'u_1', name: 'John Doe', role: 'admin' },
    { _id: 'u_2', name: 'Jane Smith', role: 'manager' },
    { _id: 'u_3', name: 'Peter Jones', role: 'engineer' },
    { _id: 'u_4', name: 'Mary Brown', role: 'viewer' },
    { _id: 'u_5', name: 'Robert Green', role: 'engineer' },
];

const dummyProviders = [
    { _id: 'prov_openai', name: 'OpenAI' },
    { _id: 'prov_anthropic', name: 'Anthropic' },
    { _id: 'prov_google', name: 'Google' },
    { _id: 'prov_perplexity', name: 'Perplexity' },
];

const dummyTeams = [
    { _id: 'team_ai', name: 'AI Team', members: ['u_1', 'u_3'] },
    { _id: 'team_research', name: 'Research Team', members: ['u_2', 'u_5'] },
    { _id: 'team_ops', name: 'Ops Team', members: ['u_4'] },
];

const dummyProjects = [
    { _id: 'proj_ecom', name: 'E-commerce Dashboard', teamId: 'team_ai' },
    { _id: 'proj_crm', name: 'CRM System', teamId: 'team_research' },
    { _id: 'proj_cms', name: 'CMS Platform', teamId: 'team_ops' },
    { _id: 'proj_support', name: 'AI Support Assistant', teamId: 'team_ai' },
    { _id: 'proj_finance', name: 'Financial Insights Tool', teamId: 'team_research' },
];

const dummyUsageRecords = [
    // October 2024
    { _id: 'ur_1', projectId: 'proj_ecom', providerId: 'prov_openai', cost: 12.5, tokens: 125000, date: '2024-10-01' },
    { _id: 'ur_2', projectId: 'proj_crm', providerId: 'prov_anthropic', cost: 18.2, tokens: 90000, date: '2024-10-03' },
    { _id: 'ur_3', projectId: 'proj_ecom', providerId: 'prov_openai', cost: 7.8, tokens: 78000, date: '2024-10-05' },
    { _id: 'ur_4', projectId: 'proj_cms', providerId: 'prov_google', cost: 5.1, tokens: 51000, date: '2024-10-07' },
    { _id: 'ur_5', projectId: 'proj_crm', providerId: 'prov_anthropic', cost: 22.0, tokens: 110000, date: '2024-10-10' },
    { _id: 'ur_6', projectId: 'proj_ecom', providerId: 'prov_openai', cost: 15.3, tokens: 153000, date: '2024-10-12' },
    { _id: 'ur_7', projectId: 'proj_support', providerId: 'prov_openai', cost: 9.9, tokens: 99000, date: '2024-10-15' },
    { _id: 'ur_8', projectId: 'proj_finance', providerId: 'prov_google', cost: 11.2, tokens: 56000, date: '2024-10-18' },
    { _id: 'ur_9', projectId: 'proj_ecom', providerId: 'prov_openai', cost: 10.0, tokens: 100000, date: '2024-10-20' },
    { _id: 'ur_10', projectId: 'proj_crm', providerId: 'prov_anthropic', cost: 14.7, tokens: 73500, date: '2024-10-22' },
    // November 2024
    { _id: 'ur_11', projectId: 'proj_ecom', providerId: 'prov_openai', cost: 13.0, tokens: 130000, date: '2024-11-01' },
    { _id: 'ur_12', projectId: 'proj_crm', providerId: 'prov_anthropic', cost: 19.5, tokens: 97500, date: '2024-11-03' },
    { _id: 'ur_13', projectId: 'proj_ecom', providerId: 'prov_openai', cost: 8.2, tokens: 82000, date: '2024-11-05' },
    { _id: 'ur_14', projectId: 'proj_cms', providerId: 'prov_google', cost: 5.5, tokens: 55000, date: '2024-11-07' },
    { _id: 'ur_15', projectId: 'proj_crm', providerId: 'prov_anthropic', cost: 23.5, tokens: 117500, date: '2024-11-10' },
    { _id: 'ur_16', projectId: 'proj_ecom', providerId: 'prov_openai', cost: 16.0, tokens: 160000, date: '2024-11-12' },
    { _id: 'ur_17', projectId: 'proj_support', providerId: 'prov_openai', cost: 10.5, tokens: 105000, date: '2024-11-15' },
    { _id: 'ur_18', projectId: 'proj_finance', providerId: 'prov_google', cost: 12.0, tokens: 60000, date: '2024-11-18' },
    { _id: 'ur_19', projectId: 'proj_ecom', providerId: 'prov_openai', cost: 11.0, tokens: 110000, date: '2024-11-20' },
    { _id: 'ur_20', projectId: 'proj_crm', providerId: 'prov_anthropic', cost: 15.5, tokens: 77500, date: '2024-11-22' },
    // December 2024
    { _id: 'ur_21', projectId: 'proj_ecom', providerId: 'prov_openai', cost: 14.0, tokens: 140000, date: '2024-12-01' },
    { _id: 'ur_22', projectId: 'proj_crm', providerId: 'prov_anthropic', cost: 20.0, tokens: 100000, date: '2024-12-03' },
    { _id: 'ur_23', projectId: 'proj_ecom', providerId: 'prov_openai', cost: 8.5, tokens: 85000, date: '2024-12-05' },
    { _id: 'ur_24', projectId: 'proj_cms', providerId: 'prov_google', cost: 5.8, tokens: 58000, date: '2024-12-07' },
    { _id: 'ur_25', projectId: 'proj_crm', providerId: 'prov_anthropic', cost: 24.0, tokens: 120000, date: '2024-12-10' },
    { _id: 'ur_26', projectId: 'proj_ecom', providerId: 'prov_openai', cost: 16.5, tokens: 165000, date: '2024-12-12' },
    { _id: 'ur_27', projectId: 'proj_support', providerId: 'prov_openai', cost: 11.0, tokens: 110000, date: '2024-12-15' },
    { _id: 'ur_28', projectId: 'proj_finance', providerId: 'prov_google', cost: 12.5, tokens: 62500, date: '2024-12-18' },
    { _id: 'ur_29', projectId: 'proj_ecom', providerId: 'prov_openai', cost: 11.5, tokens: 115000, date: '2024-12-20' },
    { _id: 'ur_30', projectId: 'proj_crm', providerId: 'prov_anthropic', cost: 16.0, tokens: 80000, date: '2024-12-22' },
];

const dummyBudgets = [
    { _id: 'b_1', projectId: 'proj_ecom', amountUSD: 500, period: 'monthly', alerts: [{ threshold: 0.8, triggered: false, notify: true }], startDate: '2024-12-01', endDate: '2024-12-31' },
    { _id: 'b_2', projectId: 'proj_crm', amountUSD: 1200, period: 'monthly', alerts: [{ threshold: 0.5, triggered: true, notify: true }], startDate: '2024-12-01', endDate: '2024-12-31' },
    { _id: 'b_3', projectId: 'proj_cms', amountUSD: 300, period: 'monthly', alerts: [{ threshold: 0.9, triggered: false, notify: false }], startDate: '2024-12-01', endDate: '2024-12-31' },
];

const dummyAlerts = [
    { _id: 'a_1', budgetId: 'b_2', projectId: 'proj_crm', firedAt: '2024-12-15T10:00:00Z', currentSpendUSD: 650, thresholdPercent: 0.5, acknowledged: false },
    { _id: 'a_2', budgetId: 'b_1', projectId: 'proj_ecom', firedAt: '2024-12-20T14:00:00Z', currentSpendUSD: 420, thresholdPercent: 0.8, acknowledged: true },
];

const Analytics = () => {
    const [dateRange, setDateRange] = useState([
        moment().subtract(2, 'months').startOf('month'),
        moment().endOf('month')
    ]);

    const filteredUsageRecords = useMemo(() => {
        if (!dateRange || dateRange.length !== 2) {
            return dummyUsageRecords;
        }
        const [startDate, endDate] = dateRange;
        return dummyUsageRecords.filter(record => {
            const recordDate = moment(record.date);
            return recordDate.isBetween(startDate, endDate, 'day', '[]');
        });
    }, [dummyUsageRecords, dateRange]);

    const totalSpend = useMemo(() => {
        return filteredUsageRecords.reduce((sum, record) => sum + record.cost, 0);
    }, [filteredUsageRecords]);

    const totalTokens = useMemo(() => {
        return filteredUsageRecords.reduce((sum, record) => sum + record.tokens, 0);
    }, [filteredUsageRecords]);

    const activeAlertsCount = useMemo(() => {
        return dummyAlerts.filter(alert => !alert.acknowledged).length;
    }, [dummyAlerts]);

    const spendByProjectData = useMemo(() => {
        const spendMap = {};
        filteredUsageRecords.forEach(record => {
            const project = dummyProjects.find(p => p._id === record.projectId);
            if (project) {
                spendMap[project.name] = (spendMap[project.name] || 0) + record.cost;
            }
        });
        return Object.entries(spendMap).map(([project, spend]) => ({ project, spend }));
    }, [filteredUsageRecords, dummyProjects]);

    const spendByProviderData = useMemo(() => {
        const spendMap = {};
        filteredUsageRecords.forEach(record => {
            const provider = dummyProviders.find(p => p._id === record.providerId);
            if (provider) {
                spendMap[provider.name] = (spendMap[provider.name] || 0) + record.cost;
            }
        });
        return Object.entries(spendMap).map(([provider, spend]) => ({ provider, spend }));
    }, [filteredUsageRecords, dummyProviders]);

    const spendOverTimeData = useMemo(() => {
        const dailySpendMap = {};
        filteredUsageRecords.forEach(record => {
            const date = moment(record.date).format('YYYY-MM-DD');
            dailySpendMap[date] = (dailySpendMap[date] || 0) + record.cost;
        });
        return Object.entries(dailySpendMap).map(([date, value]) => ({ date, value })).sort((a, b) => moment(a.date).diff(moment(b.date)));
    }, [filteredUsageRecords]);

    const lineConfig = {
        data: spendOverTimeData,
        xField: 'date',
        yField: 'value',
        seriesField: 'category', // Not used for single line, but required by type
        smooth: true,
        tooltip: { formatter: (datum) => ({ name: 'Spend (USD)', value: `$${datum.value.toFixed(2)}` }) },
    };

    const barConfigProject = {
        data: spendByProjectData,
        xField: 'spend',
        yField: 'project',
        seriesField: 'project',
        legend: { position: 'top-left' },
        tooltip: { formatter: (datum) => ({ name: 'Spend (USD)', value: `$${datum.spend.toFixed(2)}` }) },
    };

    const barConfigProvider = {
        data: spendByProviderData,
        xField: 'spend',
        yField: 'provider',
        seriesField: 'provider',
        legend: { position: 'top-left' },
        tooltip: { formatter: (datum) => ({ name: 'Spend (USD)', value: `$${datum.spend.toFixed(2)}` }) },
    };

    return (
        <div style={{ padding: '20px' }}>
            <Title level={2}>LLM Cost Management Dashboard</Title>
            <Space style={{ marginBottom: '20px' }}>
                <RangePicker
                    value={dateRange}
                    onChange={setDateRange}
                    ranges={{
                        'Last 7 Days': [moment().subtract(7, 'days'), moment()],
                        'Last 30 Days': [moment().subtract(30, 'days'), moment()],
                        'This Month': [moment().startOf('month'), moment().endOf('month')],
                        'Last Month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')],
                    }}
                />
            </Space>

            <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
                <Col span={6}>
                    <Card>
                        <Statistic title="Total Users" value={dummyUsers.length} />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic title="Total Teams" value={dummyTeams.length} />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic title="Total Projects" value={dummyProjects.length} />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic title="Active Alerts" value={activeAlertsCount} valueStyle={{ color: activeAlertsCount > 0 ? '#cf1322' : '#3f8600' }} />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
                <Col span={12}>
                    <Card title="Total Spend (USD)">
                        <Statistic value={totalSpend} precision={2} prefix="$" />
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="Total Tokens Used">
                        <Statistic value={totalTokens} />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
                <Col span={24}>
                    <Card title="Spend Over Time">
                        {spendOverTimeData.length > 0 ? <Line {...lineConfig} /> : <p>No data for this period.</p>}
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]}>
                <Col span={12}>
                    <Card title="Spend By Project">
                        {spendByProjectData.length > 0 ? <Bar {...barConfigProject} /> : <p>No data for this period.</p>}
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="Spend By Provider">
                        {spendByProviderData.length > 0 ? <Bar {...barConfigProvider} /> : <p>No data for this period.</p>}
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Analytics;
