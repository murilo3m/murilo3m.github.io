import React from 'react';
import { useTranslation } from '../i18n';

const Education = () => {
  const { t } = useTranslation();
  const items = t.education.items;

  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">{t.education.title}</h2>
        </div>

        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="rounded-md border border-border bg-card p-5 shadow-sm">
              <h3 className="text-lg font-semibold">{item.degree}</h3>
              <h4 className="text-sm text-muted-foreground">{item.institution}</h4>
              <p className="text-xs text-muted-foreground mt-1">{item.period}</p>
              {item.skills && (
                <p className="mt-2">
                  <strong>{t.education.skillsLabel}</strong> {item.skills}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
