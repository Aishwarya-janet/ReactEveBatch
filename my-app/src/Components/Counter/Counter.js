import React, { Component } from 'react';

class Counter extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
      showPassword: false
    };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    this.setState({ count: this.state.count - 1 });
    console.log(this.state.count);
  };

  togglePassword = () => {
    this.setState({ showPassword: !this.state.showPassword });
  };

  render() {
    return (
      <div>
        <h1>Class Component</h1>
        <h1>My name is {this.props.pname} and my age is {this.props.page}</h1>
        <h1>Count : {this.state.count}</h1>

        <button onClick={this.increment}>Increment</button>
        <button onClick={this.decrement}>Decrement</button>
        <br />

        <input
          type={this.state.showPassword ? "text" : "password"}
          placeholder="enter password"
        />

        <button onClick={this.togglePassword}>
          {this.state.showPassword ? "Hide Password" : "Show Password"}
        </button>
      </div>
    );
  }
}

export default Counter;