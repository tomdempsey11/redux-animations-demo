import React from "react";
import { BrowserRouter as Router, Route, Link, Switch } from "react-router-dom";

import BarChart from "./bar-chart"; // uses bar-chart/index.js export
import Spheres from "./spheres/src";    // uses spheres/index.js export
import Tree from "./tree";      // uses tree/index.js export

function App() {
  return (
    <Router>
      <div>
        {/* Simple navigation bar */}
        <nav
          style={{
            padding: "10px",
            marginBottom: "20px",
            borderBottom: "1px solid #ccc"
          }}
        >
          <Link to="/" style={{ marginRight: "15px" }}>Bar Chart</Link>
          <Link to="/spheres" style={{ marginRight: "15px" }}>Spheres</Link>
          <Link to="/tree" style={{ marginRight: "15px" }}>Tree</Link>
        </nav>

        {/* Routes */}
        <Switch>
          <Route exact path="/" component={BarChart} />
          <Route path="/spheres" component={Spheres} />
          <Route path="/tree" component={Tree} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;
