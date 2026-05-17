import { createGraph } from './data';
import { initUI } from './ui';
import 'vis-network/styles/vis-network.min.css'; 

const graph = createGraph();
initUI(graph);