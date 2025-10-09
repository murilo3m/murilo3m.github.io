import React from 'react';

const Education = () => {
  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Education</h2>
        </div>

        <div className="space-y-4">
          <div className="rounded-md border border-border bg-card p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Postgraduate Lato Sensu in Java Applied Engineering</h3>
            <h4 className="text-sm text-muted-foreground">UNIPDS</h4>
            <p className="text-xs text-muted-foreground mt-1">October 2025 - October 2026</p>
            <p className="mt-2">
              <strong>Skills:</strong> Java · Spring Framework · Quarkus · React.js · Retrieval-Augmented Generation (RAG)
            </p>
          </div>

          <div className="rounded-md border border-border bg-card p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Postgraduate Lato Sensu in Go Expert</h3>
            <h4 className="text-sm text-muted-foreground">Full Cycle</h4>
            <p className="text-xs text-muted-foreground mt-1">May 2024 - September 2025</p>
            <p className="mt-2">
              <strong>Skills:</strong> Go Programming Language · Solution Architecture
            </p>
          </div>

          <div className="rounded-md border border-border bg-card p-5 shadow-sm">
            <h3 className="text-lg font-semibold">MBA in Data Analysis with BI and Big Data</h3>
            <h4 className="text-sm text-muted-foreground">Cruzeiro do Sul Virtual</h4>
            <p className="text-xs text-muted-foreground mt-1">2021 - 2022</p>
          </div>

          <div className="rounded-md border border-border bg-card p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Bachelor’s Degree in Information Systems</h3>
            <h4 className="text-sm text-muted-foreground">Uni-FACEF</h4>
            <p className="text-xs text-muted-foreground mt-1">2014 - 2017</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
