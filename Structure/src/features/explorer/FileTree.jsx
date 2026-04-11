import { treeData } from './mockData';

const Node = ({ node }) => (
  <div className="ml-4 border-l border-slate-200 pl-4 py-1">
    <span className="text-sm">● {node.name}</span>
    {node.children?.map(child => <Node key={child.name} node={child} />)}
  </div>
);

export default function FileTree() {
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-lg font-bold mb-4">Trees (Recursive)</h2>
      <Node node={treeData} />
    </div>
  );
}