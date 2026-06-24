function buildTree(node, graph) {
  const children = graph[node] || [];

  const result = {};

  for (const child of children) {
    result[child] = buildTree(child, graph);
  }

  return result;
}

function getDepth(node, graph) {
  const children = graph[node] || [];

  if (children.length === 0) {
    return 1;
  }

  let maxDepth = 0;

  for (const child of children) {
    maxDepth = Math.max(
      maxDepth,
      getDepth(child, graph)
    );
  }

  return maxDepth + 1;
}

function detectCycle(node, graph, visiting, visited) {
  if (visiting.has(node)) {
    return true;
  }

  if (visited.has(node)) {
    return false;
  }

  visiting.add(node);

  for (const child of graph[node] || []) {
    if (
      detectCycle(
        child,
        graph,
        visiting,
        visited
      )
    ) {
      return true;
    }
  }

  visiting.delete(node);
  visited.add(node);

  return false;
}

module.exports = function processData(data) {

  const invalid_entries = [];
  const duplicate_edges = [];

  const graph = {};
  const parentMap = {};

  const edgeSet = new Set();
  const duplicateSet = new Set();

  const regex = /^[A-Z]->[A-Z]$/;

  for (let item of data) {

    item = item.trim();

    if (
      !regex.test(item)
    ) {
      invalid_entries.push(item);
      continue;
    }

    const [parent, child] =
      item.split("->");

    if (parent === child) {
      invalid_entries.push(item);
      continue;
    }

    if (edgeSet.has(item)) {

      if (!duplicateSet.has(item)) {

        duplicateSet.add(item);
        duplicate_edges.push(item);

      }

      continue;
    }

    edgeSet.add(item);

    if (parentMap[child]) {
      continue;
    }

    parentMap[child] = parent;

    graph[parent] ??= [];
    graph[child] ??= [];

    graph[parent].push(child);
  }

  const nodes = new Set();

  Object.keys(graph).forEach(node => {

    nodes.add(node);

    graph[node].forEach(child =>
      nodes.add(child)
    );
  });

  const visited = new Set();

  const hierarchies = [];

  let total_trees = 0;
  let total_cycles = 0;

  let largestDepth = 0;
  let largest_tree_root = "";

  for (const node of nodes) {

    if (visited.has(node))
      continue;

    const component = [];
    const stack = [node];

    while (stack.length) {

      const current =
        stack.pop();

      if (visited.has(current))
        continue;

      visited.add(current);

      component.push(current);

      for (
        const child of graph[current] || []
      ) {
        stack.push(child);
      }

      if (parentMap[current]) {
        stack.push(parentMap[current]);
      }
    }

    let root = component.find(
      n => !parentMap[n]
    );

    if (!root) {
      root = [...component].sort()[0];
    }

    const cycle = detectCycle(
      root,
      graph,
      new Set(),
      new Set()
    );

    if (cycle) {

      total_cycles++;

      hierarchies.push({
        root,
        tree: {},
        has_cycle: true
      });

      continue;
    }

    const tree = {
      [root]: buildTree(
        root,
        graph
      )
    };

    const depth =
      getDepth(root, graph);

    total_trees++;

    if (
      depth > largestDepth ||
      (
        depth === largestDepth &&
        root < largest_tree_root
      )
    ) {
      largestDepth = depth;
      largest_tree_root = root;
    }

    hierarchies.push({
      root,
      tree,
      depth
    });
  }

  return {
    hierarchies,
    invalid_entries,
    duplicate_edges,

    summary: {
      total_trees,
      total_cycles,
      largest_tree_root
    }
  };
};