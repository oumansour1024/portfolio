const logos = new Map([
  ["Python", "python"],
  ["Java", "java"],
  ["JavaScript", "javascript"],
  ["TypeScript", "typescript"],
  ["PySpark", "apachespark"],
  ["Apache Airflow", "apacheairflow"],
  ["PostgreSQL", "postgresql"],
  ["Oracle", "oracle"],
  ["Redis", "redis"],
  ["FastAPI", "fastapi"],
  ["Django", "django"],
  ["Spring", "spring"],
  ["React", "react"],
  ["HTML", "html5"],
  ["CSS", "css3"],
  ["Tailwind CSS", "tailwindcss"],
  ["Flutter", "flutter"],
  ["Docker", "docker"],
  ["Git", "git"],
  ["GitHub Actions", "githubactions"],
  ["Pandas", "pandas"],
  ["Matplotlib", "matplotlib"],
  ["Chart.js", "chartjs"]
]);

const symbols = new Map([
  ["SQL", "database"],
  ["ETL / ELT", "pipeline"],
  ["Data Warehousing", "warehouse"],
  ["dbt", "pipeline"],
  ["PostGIS", "map"],
  ["Chroma", "vector"],
  ["pgvector", "vector"],
  ["Machine Learning", "brain"],
  ["NLP", "text"],
  ["RAG", "search"],
  ["LangChain", "pipeline"],
  ["Embeddings", "vector"],
  ["Vector Databases", "database"],
  ["Leaflet", "map"],
  ["CI/CD", "pipeline"],
  ["Power BI", "chart"],
  ["Data Storytelling", "presentation"]
]);

export function toolIcon(tool, assetBase) {
  const logo = logos.get(tool);
  const icon = logo ?? symbols.get(tool) ?? "technology";
  const className = logo ? "tag-icon tag-logo" : "tag-icon";
  return '<svg class="' + className + '" width="16" height="16" aria-hidden="true" focusable="false">' +
    '<use href="' + assetBase + 'icons/tools.svg#' + icon + '"></use></svg>';
}
