import React, { Component } from 'react';

class Lifecycle extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    console.log("1. Constructor called");
  }

  static getDerivedStateFromProps(props, state) {
    console.log("2. getDerivedStateFromProps called");
    return null;
  }

  componentDidMount() {
    console.log("4. componentDidMount called");
  }

  shouldComponentUpdate(nextProps, nextState) {
    console.log("Update 2. shouldComponentUpdate called");
    return true;
  }

  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log("Update 4. getSnapshotBeforeUpdate - Previous count:", prevState.count);
    return null;
  }

  componentDidUpdate(prevProps, prevState) {
    console.log("Update 5. componentDidUpdate - New count:", this.state.count);
  }

  componentWillUnmount() {
    console.log("Unmount. componentWillUnmount called");
  }

  render() {
    console.log("3. Render called");
    return (
      <div>
        <h1>Lifecycle Component</h1>
        <h2>Count: {this.state.count}</h2>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </div>
    );
  }
}

export default Lifecycle;