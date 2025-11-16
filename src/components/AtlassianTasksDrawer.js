import PropTypes from 'prop-types';
import React, { Component } from "react";
import { DrawerItemGroup, DrawerItem } from "@atlaskit/drawer";

import ErrorIcon from "@atlaskit/icon/glyph/error";
import TaskIcon from "@atlaskit/icon/glyph/task";
import BitbucketBranchesIcon from "@atlaskit/icon/glyph/bitbucket/branches";

import { getNextBestTasks } from '../services/atlassianTaskService';

export default class AtlassianTasksDrawer extends Component {
  static propTypes = {
    onItemClicked: PropTypes.func,
  };

  state = {
    tasks: [],
    loading: true,
    error: null,
  };

  componentDidMount() {
    this.loadTasks();
  }

  loadTasks = () => {
    this.setState({ loading: true, error: null });
    getNextBestTasks()
      .then(tasks => {
        this.setState({ tasks, loading: false });
      })
      .catch(error => {
        this.setState({ error: error.message, loading: false });
      });
  };

  getIconForTask = (task) => {
    switch (task.type) {
      case 'pipeline_failure':
        return BitbucketBranchesIcon;
      case 'urgent_jira':
        return task.priority === 'Highest' ? ErrorIcon : TaskIcon;
      default:
        return TaskIcon;
    }
  };

  getTaskGroups = () => {
    const { tasks } = this.state;
    
    const pipelineFailures = tasks.filter(task => task.type === 'pipeline_failure');
    const urgentJiraItems = tasks.filter(task => task.type === 'urgent_jira');

    const groups = [];

    if (pipelineFailures.length > 0) {
      groups.push({
        title: 'Pipeline Failures',
        items: pipelineFailures.map(task => [
          task.url,
          task.title,
          task.description,
          this.getIconForTask(task),
          task
        ])
      });
    }

    if (urgentJiraItems.length > 0) {
      groups.push({
        title: 'Urgent Jira Items',
        items: urgentJiraItems.map(task => [
          task.url,
          task.title,
          task.description,
          this.getIconForTask(task),
          task
        ])
      });
    }

    return groups;
  };

  render() {
    const { loading, error } = this.state;

    if (loading) {
      return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <p>Loading your next best tasks...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <ErrorIcon label="Error" />
          <p>Error loading tasks: {error}</p>
          <button onClick={this.loadTasks}>Retry</button>
        </div>
      );
    }

    const taskGroups = this.getTaskGroups();

    if (taskGroups.length === 0) {
      return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <TaskIcon label="No tasks" />
          <p>Great! No urgent tasks at the moment.</p>
          <button onClick={this.loadTasks}>Refresh</button>
        </div>
      );
    }

    return (
      <div>
        <div style={{ 
          padding: '12px', 
          borderBottom: '1px solid #e1e5e9',
          backgroundColor: '#f4f5f7'
        }}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>
            Next Best Tasks
          </h3>
          <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#6b778c' }}>
            Your most urgent Atlassian tasks
          </p>
        </div>
        {
          taskGroups.map(taskGroup => {
            return (
              <DrawerItemGroup key={taskGroup.title} title={taskGroup.title}>
                {
                  taskGroup.items.map(item => {
                    const [url, title, description, Icon, task] = item;
                    return (
                      <DrawerItem
                        key={task.id}
                        href={url}
                        elemBefore={<Icon label={task.type} />}
                        onClick={this.props.onItemClicked}
                        description={description}
                      >
                        <div>
                          <div style={{ fontWeight: 500 }}>{title}</div>
                          {task.assignee && (
                            <div style={{ fontSize: '12px', color: '#6b778c' }}>
                              Assigned to: {task.assignee}
                            </div>
                          )}
                          {task.lastUpdated && (
                            <div style={{ fontSize: '12px', color: '#6b778c' }}>
                              Updated: {new Date(task.lastUpdated).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </DrawerItem>
                    );
                  })
                }
              </DrawerItemGroup>
            )
          })
        }
        <div style={{ padding: '12px', textAlign: 'center' }}>
          <button 
            onClick={this.loadTasks}
            style={{
              background: 'none',
              border: '1px solid #dfe1e6',
              borderRadius: '3px',
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            Refresh Tasks
          </button>
        </div>
      </div>
    );
  }
}