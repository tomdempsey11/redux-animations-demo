import React from "react";
import data from "./data";      // if this gives an error, try: import { data } from "./data";
import TreeVis from "./Tree";   // default export from Tree.js (the class App)

function TreePage() {
  const width = 800;
  const height = 600;

  return <TreeVis data={data} width={width} height={height} />;
}

export default TreePage;
