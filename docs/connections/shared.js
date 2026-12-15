// A pathway that accepts either side of a paired organ still links to
// the exact profile the student chooses. Each side has its own save ID.
(() => {
  const graph=window.treePaths;
  const pairs=[['body:left-kidney','body:right-kidney'],['body:left-lung','body:right-lung']];
  graph.equivalents=id=>pairs.find(pair=>pair.includes(id))||[id];
  graph.unmet=(id,facts)=>(graph.nodes[id]?.requires||[]).filter(parent=>
    !graph.equivalents(parent).some(key=>facts[key]));
})();
