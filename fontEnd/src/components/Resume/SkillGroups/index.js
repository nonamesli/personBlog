import React from 'react';

const CORE_SKILLS = new Set(['React', 'Webpack', 'Ant Design', 'Node.js', 'TypeScript', 'JavaScript', 'ES6+']);

export default function SkillGroups ({ skills = {} }) {
  const entries = Object.entries(skills);
  if (!entries.length) {
    return <p className='pb-muted' style={{ fontSize: 13 }}>暂无技能记录。</p>;
  }

  return (
    <div className='pb-skill-groups'>
      {entries.map(([category, tags]) => (
        <div key={category} className='pb-skill-groups__group'>
          <div className='pb-skill-groups__name'>
            {category}
            <small>{(tags || []).length} 项</small>
          </div>
          <div className='pb-skill-groups__tags'>
            {(tags || []).map(tag => (
              <span key={tag} className={`pb-skill-groups__tag ${CORE_SKILLS.has(tag) ? 'is-core' : ''}`}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
