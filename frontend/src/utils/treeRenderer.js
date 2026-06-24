function renderTree(
  node,
  treeObj,
  prefix = "",
  isLast = true
) {
  const lines = [];

  if (prefix === "") {
    lines.push(node);
  } else {
    lines.push(
      `${prefix}${isLast ? "└──" : "├──"} ${node}`
    );
  }

  const children = Object.keys(
    treeObj[node] || {}
  );

  children.forEach((child, index) => {
    lines.push(
      ...renderTree(
        child,
        treeObj[node],
        prefix +
          (isLast ? "    " : "│   "),
        index === children.length - 1
      )
    );
  });

  return lines;
}

export function buildTreeLines(
  root,
  tree
) {
  return renderTree(root, tree).join("\n");
}