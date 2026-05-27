// src/components/Certifications.js
import React, { useState } from 'react';
import ReactCardFlip from 'react-card-flip';
import { FaAws, FaGithub } from 'react-icons/fa';
import { useTranslation } from '../i18n';

const iconFor = (icon) => {
  if (icon === 'aws') return <FaAws size={40} className="mx-auto mb-3 text-[#FF9900]" />;
  if (icon === 'github') return <FaGithub size={40} className="mx-auto mb-3 text-foreground" />;
  return null;
};

const backBgFor = (icon) => (icon === 'aws' ? 'bg-[#FF9900]' : 'bg-foreground');

const Certifications = () => {
  const { t } = useTranslation();
  const items = t.certifications.items;
  const [flipped, setFlipped] = useState({});

  const handleFlip = (key) => {
    setFlipped((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="certifications" className="py-16 sm:py-20 lg:py-24 bg-foreground/[0.02]">
      <div className="container text-center">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">{t.certifications.title}</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((cert, idx) => (
            <ReactCardFlip key={idx} isFlipped={!!flipped[idx]} flipDirection="horizontal">
              <div className="rounded-md border border-border bg-card p-6 shadow-sm cursor-pointer" onClick={() => handleFlip(idx)}>
                {iconFor(cert.icon)}
                <h3 className="text-lg font-semibold">{cert.name}</h3>
                <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                <p className="text-sm text-muted-foreground">{cert.period}</p>
                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-primary font-medium">
                  {cert.name}
                </a>
              </div>

              <div className={`rounded-md border border-border ${backBgFor(cert.icon)} p-4 text-white cursor-pointer`} onClick={() => handleFlip(idx)}>
                <img src={cert.image} alt={cert.name} className="w-full h-auto rounded-md" loading="lazy" />
              </div>
            </ReactCardFlip>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
