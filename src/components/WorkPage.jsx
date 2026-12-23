import React, { useEffect, useMemo } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { categories, projects } from '../data/projects.js';
import ArcList from './ArcList.jsx';
import CategoryTile from './CategoryTile.jsx';
import DecryptedText from './bits/DecryptedText.jsx';

const WorkPage = () => {
  const { hash } = useLocation();
  const navigate = useNavigate();

  // Lock this page to the viewport so there is nothing to scroll (see .fit-screen in styles.css).
  useEffect(() => {
    document.documentElement.classList.add('fit-screen');
    return () => document.documentElement.classList.remove('fit-screen');
  }, []);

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

  const detail = (item) => {
    const list = projects.filter((p) => p.category === item.id);
    const cat = categories.find((c) => c.id === item.id);
    return (
      <>
        <p className="detail-kicker">{item.sub}</p>
        <p className="detail-blurb">{cat.blurb}</p>
        <ul className="detail-list">
          {list.slice(0, 3).map((p) => (
            <li key={p.id}>{p.title}</li>
          ))}
          {list.length > 3 && <li className="more">+ {list.length - 3} more</li>}
        </ul>
        <Link className="btn" to={item.href}>Open {item.title} →</Link>
      </>
    );
  };

  return (
    <main className="wrap work-browser">
      <div className="work-head">
        <p className="prompt">work</p>
        <h1><DecryptedText text="Projects & labs" animateOn="view" speed={60} /></h1>
        <p className="lede">Scroll the categories, then open one to see its projects.</p>
      </div>
      <ArcList items={items} onActivate={(item) => navigate(item.href)} renderDetail={detail} />
    </main>
  );
};

export default WorkPage;
