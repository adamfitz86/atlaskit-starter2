// Mock service for Atlassian tasks
// In a real implementation, this would connect to Atlassian APIs

const mockPipelineFailures = [
  {
    id: 'pipeline-1',
    type: 'pipeline_failure',
    title: 'Build failed on main branch',
    description: 'atlaskit-starter: Build #142 failed',
    url: 'https://bitbucket.org/atlassian/atlaskit-starter/addon/pipelines/home#!/results/142',
    assignee: 'John Doe',
    lastUpdated: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    repository: 'atlaskit-starter',
    branch: 'main',
    buildNumber: 142
  },
  {
    id: 'pipeline-2',
    type: 'pipeline_failure',
    title: 'Deployment failed to staging',
    description: 'my-project: Deploy to staging #89 failed',
    url: 'https://bitbucket.org/atlassian/my-project/addon/pipelines/home#!/results/89',
    assignee: 'Jane Smith',
    lastUpdated: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    repository: 'my-project',
    branch: 'develop',
    buildNumber: 89
  }
];

const mockUrgentJiraItems = [
  {
    id: 'jira-1',
    type: 'urgent_jira',
    title: 'CRITICAL: Production API returning 500 errors',
    description: 'Users unable to login, affecting 50% of traffic',
    url: 'https://atlassian.atlassian.net/browse/PROD-123',
    assignee: 'Alice Johnson',
    lastUpdated: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    priority: 'Highest',
    status: 'In Progress',
    issueType: 'Bug',
    project: 'PROD'
  },
  {
    id: 'jira-2',
    type: 'urgent_jira',
    title: 'HIGH: Security vulnerability in auth service',
    description: 'CVE-2023-12345 needs immediate patching',
    url: 'https://atlassian.atlassian.net/browse/SEC-456',
    assignee: 'Bob Wilson',
    lastUpdated: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    priority: 'High',
    status: 'To Do',
    issueType: 'Security',
    project: 'SEC'
  },
  {
    id: 'jira-3',
    type: 'urgent_jira',
    title: 'URGENT: Database migration blocking release',
    description: 'Migration script failing on production database',
    url: 'https://atlassian.atlassian.net/browse/DB-789',
    assignee: 'Carol Davis',
    lastUpdated: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
    priority: 'Highest',
    status: 'In Progress',
    issueType: 'Task',
    project: 'DB'
  }
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getNextBestTasks = () => {
  // Simulate network delay
  return delay(800).then(() => {
    // In a real implementation, this would make actual API calls to:
    // 1. Bitbucket Pipelines API for failed builds
    // 2. Jira API for urgent/high priority issues
    
    const allTasks = [...mockPipelineFailures, ...mockUrgentJiraItems];
    
    // Sort by urgency and recency
    const sortedTasks = allTasks.sort((a, b) => {
      // Priority order: pipeline failures first, then by Jira priority, then by time
      if (a.type === 'pipeline_failure' && b.type !== 'pipeline_failure') return -1;
      if (b.type === 'pipeline_failure' && a.type !== 'pipeline_failure') return 1;
      
      if (a.type === 'urgent_jira' && b.type === 'urgent_jira') {
        const priorityOrder = { 'Highest': 0, 'High': 1, 'Medium': 2, 'Low': 3 };
        const aPriority = priorityOrder[a.priority] || 3;
        const bPriority = priorityOrder[b.priority] || 3;
        
        if (aPriority !== bPriority) {
          return aPriority - bPriority;
        }
      }
      
      // Sort by most recent
      return new Date(b.lastUpdated) - new Date(a.lastUpdated);
    });
    
    return sortedTasks;
  });
};

export const refreshTasks = () => {
  return getNextBestTasks();
};

// In a real implementation, these would be actual API calls:

export const getPipelineFailures = () => {
  // Would call Bitbucket Pipelines API
  // GET /2.0/repositories/{workspace}/{repo_slug}/pipelines/?state=FAILED
  return delay(500).then(() => mockPipelineFailures);
};

export const getUrgentJiraIssues = () => {
  // Would call Jira API
  // GET /rest/api/3/search?jql=priority in (Highest, High) AND status != Done
  return delay(500).then(() => mockUrgentJiraItems);
};