import React, { useMemo } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { categories, projects } from '../data/projects.js';
import ArcList from './ArcList.jsx';
import CategoryTile from './CategoryTile.jsx';
import DecryptedText from './bits/DecryptedText.jsx';

const WorkPage = () => {
  const { hash } = useLocation();
  const navigate = useNavigate();

  // Old links like /work#spam-backdoor now live on their category page.
  const legacy = projects.find((p) => p.id === hash.slice(1));

  const items = useMemo(
    () =>
      categories.map((c) => {
        const count = projects.filter((p) => p.category === c.id).length;
        return {
          id: c.id,
          title: c.label,
          sub: `${count} ${count === 1 ? 'project' : 'projects'}`,
          href: `/work/${c.id}`,
          image: c.image,
          tile: <CategoryTile id={c.id} label={c.label} count={count} />,
        };
      }),
    []
  );

  if (legacy) return <Navigate to={`/work/${legacy.category}#${legacy.id}`} replace />;

  return (
    <main className="wrap">
      <p className="prompt">work</p>
      <h1><DecryptedText text="Projects & labs" animateOn="view" speed={60} /></h1>
      <p className="lede">
        Scroll through the categories, then open one to see its projects.
      </p>
      <div style={{ marginTop: 36 }}>
        <ArcList items={items} onActivate={(item) => navigate(item.href)} />
      </div>
    </main>
  );
};

export default WorkPage;
