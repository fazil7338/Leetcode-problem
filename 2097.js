
var validArrangement = function(pairs) {
    let graph = new Map();
    let indegree = new Map();
    let outdegree = new Map();

    // Build directed graph
    for (let [u, v] of pairs) {
        if (!graph.has(u)) {
            graph.set(u, []);
        }

        graph.get(u).push(v);

        outdegree.set(u, (outdegree.get(u) || 0) + 1);
        indegree.set(v, (indegree.get(v) || 0) + 1);
    }

    // Find starting node
    let start = pairs[0][0];

    for (let node of outdegree.keys()) {
        let out = outdegree.get(node) || 0;
        let inn = indegree.get(node) || 0;

        if (out - inn === 1) {
            start = node;
            break;
        }
    }

    // Hierholzer's Algorithm
    let path = [];
    let stack = [start];

    while (stack.length > 0) {
        let node = stack[stack.length - 1];

        if (graph.has(node) && graph.get(node).length > 0) {
            let next = graph.get(node).pop();
            stack.push(next);
        } else {
            path.push(stack.pop());
        }
    }

    path.reverse();

    // Convert nodes into pairs
    let result = [];

    for (let i = 0; i < path.length - 1; i++) {
        result.push([path[i], path[i + 1]]);
    }

    return result;
};
