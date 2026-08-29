import React, { Component } from "react";
import "./TemperatureConverter.css";

class TemperatureConverter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      celsius: "",
      fahrenheit: "",
    };
  }

  handleCelsiusChange = (e) => {
    // TODO: Implement Celsius to Fahrenheit conversion
    const value = e.target.value;
    this.setState({
      celsius: Number(value),
      fahrenheit: value === "" ? "" : Number((Number(value) * 9) / 5 + 32),
    });
  };

  handleFahrenheitChange = (e) => {
    // TODO: Implement Fahrenheit to Celsius conversion
    const value = e.target.value;
    this.setState({
      fahrenheit: Number(value),
      celsius: value === "" ? "" : Number(((Number(value) - 32) * 5) / 9),
    });
  };

  render() {
    return (
      <div className="temperature-converter">
        <div>
          <label>Celsius:</label>
          <input
            type="number"
            placeholder="Celsius"
            onChange={this.handleCelsiusChange}
            value={this.state.celsius}
          />
        </div>
        <div>
          <label>Fahrenheit:</label>
          <input
            type="number"
            placeholder="Fahrenheit"
            onChange={this.handleFahrenheitChange}
            value={this.state.fahrenheit}
          />
        </div>
      </div>
    );
  }
}

export default TemperatureConverter;
