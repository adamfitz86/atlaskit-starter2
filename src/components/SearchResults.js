import PropTypes from 'prop-types';
import React, { Component } from "react";
import { Link } from "react-router";

export default class SearchResults extends Component {
  static propTypes = {
    matchingResults: PropTypes.arrayOf(PropTypes.object),
    onResultClicked: PropTypes.func,
  };

  render() {
    if (!this.props.matchingResults.length) {
      return (
        <p>Nothing found, keep on searching!</p>
      )
    }

    return (
      <ul
        style={{
          listStyleType: 'none',
          margin: '16px 0',
          padding: 0,
        }}
      >
        {
          this.props.matchingResults.map(result => (
            <li key={result.name} style={{padding: 8}}>
              {result.isCommand ? (
                <div
                  style={{
                    cursor: 'pointer',
                    padding: '8px',
                    borderRadius: '4px',
                    backgroundColor: '#f4f5f7',
                    border: '1px solid #dfe1e6'
                  }}
                  onClick={() => this.props.onResultClicked(result)}
                >
                  <span style={{
                    fontWeight: 600,
                    color: '#0052cc',
                    fontFamily: 'monospace'
                  }}>
                    {result.name}
                  </span>
                  <span style={{display: 'block', fontSize: '12px', color: '#6b778c'}}>
                    {result.description}
                  </span>
                </div>
              ) : (
                <div>
                  <Link
                    to={result.link}
                    onClick={this.props.onResultClicked}
                  >
                    {result.name}
                  </Link>
                  <span style={{display: 'block'}}>{result.description}</span>
                </div>
              )}
            </li>
          ))
        }
      </ul>
    );
  }
}
