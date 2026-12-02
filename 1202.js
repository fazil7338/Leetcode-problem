
var smallestStringWithSwaps = function(s, pairs) {
    let n = s.length;
    let parent = Array.from({ length: n }, (_, i) => i);

    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }
    function union(a, b) {
        let pa = find(a);
        let pb = find(b);

        if (pa !== pb) {
            parent[pa] = pb;
        }
    }
    for (let [a, b] of pairs) {
        union(a, b);
    }
    let groups = new Map();

    for (let i = 0; i < n; i++) {
        let root = find(i);

        if (!groups.has(root)) {
            groups.set(root, []);
        }

        groups.get(root).push(s[i]);
    }

    for (let chars of groups.values()) {
        chars.sort().reverse();
    }

    let result = [];

    for (let i = 0; i < n; i++) {
        let root = find(i);
        result.push(groups.get(root).pop());
    }

    return result.join("");
};
