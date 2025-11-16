# Next Best Tasks (NBT) Feature

## Overview

The Next Best Tasks feature allows users to quickly access their most urgent Atlassian tasks directly from the Rovo Dev CLI interface. This includes pipeline failures from Bitbucket and urgent Jira items.

## How to Use

1. **Open the Search Drawer**: Click the search icon in the global navigation
2. **Type the Command**: Enter `/atlassian` or `/jira` in the search box
3. **View Your Tasks**: The system will display your most urgent tasks organized by type

## Commands

- `/atlassian` - Shows next best tasks from Atlassian (primary command)
- `/jira` - Alias for `/atlassian` (for backward compatibility)

## Task Types

### Pipeline Failures
- Failed builds from Bitbucket Pipelines
- Deployment failures
- Shows repository, branch, and build number
- Links directly to the failed pipeline

### Urgent Jira Items
- High and Highest priority Jira issues
- Critical bugs and security vulnerabilities
- Blocking tasks and urgent features
- Shows assignee, priority, and last updated time

## Task Prioritization

Tasks are automatically sorted by:
1. **Pipeline failures first** - These are considered most urgent as they may block deployments
2. **Jira priority** - Highest priority items appear before High priority
3. **Recency** - Most recently updated tasks appear first within the same priority level

## Features

- **Real-time loading** - Tasks are fetched when you open the drawer
- **Refresh capability** - Click the refresh button to get the latest tasks
- **Direct links** - Click any task to go directly to the relevant Atlassian tool
- **Visual indicators** - Different icons for different task types and priorities
- **Responsive design** - Works well on different screen sizes

## Implementation Details

### Components
- `AtlassianTasksDrawer.js` - Main component for displaying tasks
- `SearchDrawer.js` - Modified to handle `/atlassian` commands
- `SearchResults.js` - Updated to support command-style results

### Service
- `atlassianTaskService.js` - Handles task fetching and sorting
- Currently uses mock data, but designed to integrate with real Atlassian APIs

### Future Enhancements
- Real API integration with Bitbucket Pipelines API
- Real API integration with Jira API
- User preferences for task filtering
- Notification system for new urgent tasks
- Task assignment and quick actions

## API Integration (Future)

When implementing real API integration, the service will connect to:

### Bitbucket Pipelines API
```
GET /2.0/repositories/{workspace}/{repo_slug}/pipelines/?state=FAILED
```

### Jira API
```
GET /rest/api/3/search?jql=priority in (Highest, High) AND status != Done
```

## Error Handling

The system gracefully handles:
- Network failures
- API timeouts
- Empty result sets
- Invalid responses

Users can retry failed requests using the "Retry" button.