import PropTypes from 'prop-types';
import React, { Component } from "react";
import SearchResults from "./SearchResults";
import AtlassianTasksDrawer from "./AtlassianTasksDrawer";

const items = [
  { name: 'Events', link: '/#events', description: 'List of events.' },
  { name: 'Nature', link: '/#nature', description: 'Types of things found in nature.' },
  { name: 'Ideas', link: '/#ideas', description: 'Page detailing specific project ideas.' },
  { name: 'Travel Plans', link: '/#travel-plans', description: 'People\'s travel plans.' },
  { name: 'Branches', link: '/#branches', description: 'All BitBucket branches you have access to.' },
  { name: 'Pages', link: '/#pages', description: 'Confluence pages you have made.' },
];

const commandItems = [
  { name: '/atlassian', description: 'Show your next best tasks from Atlassian (urgent Jira items and pipeline failures)' },
  { name: '/jira', description: 'Alias for /atlassian - show urgent tasks' },
];

export default class SearchDrawer extends Component {
  static propTypes = {
    onResultClicked: PropTypes.func,
    onSearchInputRef: PropTypes.func,
  };

  state = {
    searchString: '',
    results: items,
    showAtlassianTasks: false,
  };

  filterChange = () => {
    const searchString = this.searchInput.value;
    const isAtlassianCommand = searchString.toLowerCase() === '/atlassian' || searchString.toLowerCase() === '/jira';
    
    this.setState({
      searchString,
      showAtlassianTasks: isAtlassianCommand
    });
  };

  searchResults = () => {
    const {results, searchString, showAtlassianTasks} = this.state;

    // Show Atlassian tasks if command is entered
    if (showAtlassianTasks) {
      return (
        <AtlassianTasksDrawer
          onItemClicked={() => {
            this.props.onResultClicked();
            this.searchInput.value = '';
            this.filterChange();
          }}
        />
      );
    }

    // Check if user is typing a command
    if (searchString.startsWith('/')) {
      const matchingCommands = commandItems.filter(
        c => c.name.toLowerCase().indexOf(searchString.toLowerCase()) >= 0
      );
      
      if (matchingCommands.length > 0) {
        return (
          <SearchResults
            matchingResults={matchingCommands.map(cmd => ({
              name: cmd.name,
              description: cmd.description,
              link: '#',
              isCommand: true
            }))}
            onResultClicked={(result) => {
              if (result.isCommand && (result.name === '/atlassian' || result.name === '/jira')) {
                this.searchInput.value = result.name;
                this.filterChange();
                return;
              }
              this.props.onResultClicked();
              this.searchInput.value = '';
              this.filterChange();
            }}
          />
        );
      }
    }

    // Regular search results
    const matchingResults = results.filter(
      c => (
        c.name.toLowerCase().indexOf(searchString.toLowerCase()) >= 0 ||
        (c.description && c.description.toLowerCase().indexOf(searchString.toLowerCase()) >= 0)
      )
    ).slice(0, 10);

    return (
      <SearchResults
        matchingResults={matchingResults}
        onResultClicked={() => {
          this.props.onResultClicked();
          this.searchInput.value = '';
          this.filterChange();
        }}
      />
    )
  };

  render() {
    return (
      <div>
        <input
          type="text"
          placeholder="Search... (try /atlassian for urgent tasks)"
          onKeyUp={this.filterChange}
          ref={el => {
            this.searchInput = el;
            if (this.props.onSearchInputRef) {
              this.props.onSearchInputRef(el);
            }
          }}
          style={{
            border: 'none',
            display: 'block',
            fontSize: 24,
            fontWeight: 200,
            outline: 'none',
            padding: '0 0 0 12px',
          }}
        />
        { this.searchResults() }
      </div>
    );
  }
}
