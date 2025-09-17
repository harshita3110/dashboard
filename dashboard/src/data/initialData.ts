import { DashboardData } from '@/types/dashboard';

export const initialDashboardData: DashboardData = {
  categories: [
    {
      id: 'cspm-executive',
      name: 'CSPM Executive Dashboard',
      widgets: [
        {
          id: 'cloud-accounts',
          name: 'Cloud Accounts',
          text: 'Connected and disconnected accounts',
          type: 'CSPM',
          chartType: 'donut',
          total: 2,
          chartData: [
            { name: 'Connected', value: 2, color: '#3b82f6' },
            { name: 'Not Connected', value: 0, color: '#e5e7eb' }
          ]
        },
        {
          id: 'risk-assessment',
          name: 'Cloud Account Risk Assessment',
          text: 'Security risk breakdown',
          type: 'CSPM',
          chartType: 'donut',
          total: 9659,
          chartData: [
            { name: 'Failed', value: 1689, color: '#dc2626' },
            { name: 'Warning', value: 681, color: '#f59e0b' },
            { name: 'Not available', value: 36, color: '#9ca3af' },
            { name: 'Passed', value: 7253, color: '#10b981' }
          ]
        }
      ]
    },
    {
      id: 'cwpp-dashboard',
      name: 'CWPP Dashboard',
      widgets: [
        {
          id: 'namespace-alerts',
          name: 'Top 5 Namespace Specific Alerts',
          text: 'No Graph data available!',
          type: 'CWPP',
          chartType: 'none'
        },
        {
          id: 'workload-alerts',
          name: 'Workload Alerts',
          text: 'No Graph data available!',
          type: 'CWPP',
          chartType: 'none'
        }
      ]
    },
    {
      id: 'registry-scan',
      name: 'Registry Scan',
      widgets: [
        {
          id: 'image-risk-assessment',
          name: 'Image Risk Assessment',
          text: 'Vulnerability assessment results',
          type: 'Image',
          chartType: 'progress',
          total: 1470,
          chartData: [
            { name: 'Critical', value: 9, color: '#dc2626' },
            { name: 'High', value: 150, color: '#f59e0b' },
            { name: 'Medium', value: 311, color: '#eab308' },
            { name: 'Low', value: 1000, color: '#9ca3af' }
          ]
        },
        {
          id: 'image-security-issues',
          name: 'Image Security Issues',
          text: 'Security issues in images',
          type: 'Image',
          chartType: 'progress',
          total: 2,
          chartData: [
            { name: 'Critical', value: 2, color: '#dc2626' },
            { name: 'High', value: 2, color: '#f59e0b' }
          ]
        }
      ]
    }
  ]
};

// Available widgets that can be added to categories
export const availableWidgets = [
  {
    name: 'Cloud Accounts',
    text: 'Monitor your cloud account connections and status',
    type: 'CSPM' as const
  },
  {
    name: 'Cloud Account Risk Assessment',
    text: 'Comprehensive risk analysis of your cloud infrastructure',
    type: 'CSPM' as const
  },
  {
    name: 'Security Compliance',
    text: 'Track compliance with security frameworks and policies',
    type: 'CSPM' as const
  },
  {
    name: 'Top 5 Namespace Specific Alerts',
    text: 'Critical alerts from your Kubernetes namespaces',
    type: 'CWPP' as const
  },
  {
    name: 'Workload Alerts',
    text: 'Monitor alerts from running workloads',
    type: 'CWPP' as const
  },
  {
    name: 'Runtime Protection',
    text: 'Real-time protection status for your workloads',
    type: 'CWPP' as const
  },
  {
    name: 'Image Risk Assessment',
    text: 'Vulnerability assessment for container images',
    type: 'Image' as const
  },
  {
    name: 'Image Security Issues',
    text: 'Security issues found in container images',
    type: 'Image' as const
  },
  {
    name: 'Registry Compliance',
    text: 'Compliance status of your container registry',
    type: 'Registry' as const
  },
  {
    name: 'Scan Results',
    text: 'Latest security scan results',
    type: 'Registry' as const
  }
];