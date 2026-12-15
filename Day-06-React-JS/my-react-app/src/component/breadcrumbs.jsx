import { Link } from 'react-router-dom';

function Breadcrumbs({ title = 'AFTERHOURS', current = 'CLOTHES' }) {
  return (
    <div className="category-header">
      <span className="eyebrow-label red-eyebrow">THE CLOSH EDIT / DROP 010</span>
      <h1 className="category-title">
        {title.toUpperCase()}
        <span className="red-period">.</span>
      </h1>
      <p className="category-sub">
        Limited-run silhouettes cut for everyday movement. All prices inclusive of INR studio craft.
      </p>
      <div className="breadcrumb">
        <Link to="/">HOME</Link>
        <span>/</span>
        <span>{current.toUpperCase()}</span>
      </div>
    </div>
  );
}

export default Breadcrumbs;
