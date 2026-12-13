import { DocumentList } from "./document-list";

export function DocumentSection({ id, title, documents, children }) {
  if (documents.length === 0) return null;

  return (
    <section id={id} className="detail-section">
      <h2>{title}</h2>
      {children}
      <DocumentList documents={documents} />
    </section>
  );
}
