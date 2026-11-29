
var friendRequests = function(n, restrictions, requests) {
    // Disjoint Set Union (DSU)
    let parent = Array.from({ length: n }, (_, i) => i);

    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    let result = [];

    for (let [u, v] of requests) {
        let pu = find(u);
        let pv = find(v);

        // Already friends
        if (pu === pv) {
            result.push(true);
            continue;
        }

        let valid = true;

        // Check all restrictions
        for (let [x, y] of restrictions) {
            let px = find(x);
            let py = find(y);

            if (
                (px === pu && py === pv) ||
                (px === pv && py === pu)
            ) {
                valid = false;
                break;
            }
        }

        if (valid) {
            parent[pu] = pv;
            result.push(true);
        } else {
            result.push(false);
        }
    }

    return result;
};
