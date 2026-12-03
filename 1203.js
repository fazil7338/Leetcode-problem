var sortItems = function(n, m, group, beforeItems) {
    let groupCount = m;
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) {
            group[i] = groupCount++;
        }
    }
    let groupGraph = Array.from({ length: groupCount }, () => []);
    let itemGraph = Array.from({ length: n }, () => []);

    let groupIndegree = Array(groupCount).fill(0);
    let itemIndegree = Array(n).fill(0);

    let groupSets = Array.from({ length: groupCount }, () => new Set());
    let itemSets = Array.from({ length: n }, () => new Set());
    for (let i = 0; i < n; i++) {
        for (let prev of beforeItems[i]) {
            let g1 = group[prev];
            let g2 = group[i];

            if (g1 === g2) {
                if (!itemSets[prev].has(i)) {
                    itemSets[prev].add(i);
                    itemGraph[prev].push(i);
                    itemIndegree[i]++;
                }
            } else {
                if (!groupSets[g1].has(g2)) {
                    groupSets[g1].add(g2);
                    groupGraph[g1].push(g2);
                    groupIndegree[g2]++;
                }
            }
        }
    }
    function topoSort(nodes, graph, indegree) {
        let queue = [];
        let result = [];

        for (let node of nodes) {
            if (indegree[node] === 0) {
                queue.push(node);
            }
        }

        for (let i = 0; i < queue.length; i++) {
            let node = queue[i];
            result.push(node);

            for (let next of graph[node]) {
                indegree[next]--;

                if (indegree[next] === 0) {
                    queue.push(next);
                }
            }
        }

        return result.length === nodes.length ? result : [];
    }
    let groups = Array.from(
        { length: groupCount },
        (_, i) => i
    );

    let sortedGroups = topoSort(
        groups,
        groupGraph,
        groupIndegree
    );

    if (sortedGroups.length !== groupCount) return [];
    let groupItems = Array.from(
        { length: groupCount },
        () => []
    );
    for (let i = 0; i < n; i++) {
        groupItems[group[i]].push(i);
    }
    let answer = [];
    for (let g of sortedGroups) {
        let sortedItems = topoSort(
            groupItems[g],
            itemGraph,
            itemIndegree
        );
        if (sortedItems.length !== groupItems[g].length) {
            return [];
        }

        answer.push(...sortedItems);
    }
    return answer;
};
