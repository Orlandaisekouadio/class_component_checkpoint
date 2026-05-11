import React, { Component } from "react";
import logo from "./logo.svg";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "John Doe",
        bio: "Passionate developer with a taste for clean code and learning new technologies.",
        imgSrc: logo,
        profession: "Full Stack Developer",
      },
      shows: false,
      elapsed: 0,
    };
    this.toggleShow = this.toggleShow.bind(this);
  }

  componentDidMount() {
    this._mountedAt = Date.now();
    this._timer = setInterval(() => {
      const seconds = Math.floor((Date.now() - this._mountedAt) / 1000);
      this.setState({ elapsed: seconds });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this._timer);
  }

  toggleShow() {
    this.setState((prev) => ({ shows: !prev.shows }));
  }

  render() {
    const { person, shows, elapsed } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h2>Profile Checkpoint</h2>
          <button onClick={this.toggleShow} className="toggle-btn">
            {shows ? "Hide Profile" : "Show Profile"}
          </button>
          <p>Temps depuis le montage : {elapsed} s</p>

          {shows && (
            <div className="profile">
              <img
                src={person.imgSrc}
                className="App-logo"
                alt={person.fullName}
              />
              <h3>{person.fullName}</h3>
              <p>{person.bio}</p>
              <p>
                <strong>Profession:</strong> {person.profession}
              </p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;
