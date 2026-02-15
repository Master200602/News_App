
import './App.css';

import React, { Component } from 'react'
import Navbar from './components/Navbar'
import News from './components/News';
import LoadingBar from 'react-top-loading-bar'


import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

export default class App extends Component {
  pageSize = 5;
  apikey = process.env.REACT_APP_NEWS_API;
  state = {
    progress: 0
  }
  setProgress = (progress) => {
    this.setState({ progress: progress })
  }
  render() {
    return (
      <>
        <div>
          <Router>
            <LoadingBar
              height={4}
              color='#f11946'
              progress={this.state.progress}
            />
            <Navbar />
            <Routes>
              <Route exact
                path="/"
                element={<News setProgress={this.setProgress} apikey={this.apikey} key="general" country="us" pageSize={3} category="general" />}
              />
              <Route exact
                path="/business"
                element={<News setProgress={this.setProgress} apikey={this.apikey} key="business" country="us" category="business" pageSize={3} />}
              />
              <Route exact
                path="/sports"
                element={<News setProgress={this.setProgress} apikey={this.apikey} key="sports" country="us" category="sports" pageSize={3} />}
              />
              <Route exact
                path="/technology"
                element={<News setProgress={this.setProgress} apikey={this.apikey} key="technology" country="us" category="technology" pageSize={3} />}
              />
              <Route exact
                path="/science"
                element={<News setProgress={this.setProgress} apikey={this.apikey} key="science" country="us" category="science" pageSize={3} />}
              />
              <Route exact
                path="/health"
                element={<News setProgress={this.setProgress} apikey={this.apikey} key="health" country="us" category="health" pageSize={3} />}
              />
              <Route exact
                path="/entertainment"
                element={<News setProgress={this.setProgress} apikey={this.apikey} key="entertainment" country="us" category="entertainment" pageSize={3} />}
              />
            </Routes>
          </Router>
        </div>

      </>
    );
  }
}



