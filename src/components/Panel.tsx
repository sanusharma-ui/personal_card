import { useEffect, useRef } from "react";
import { content, type PortfolioPage } from "@/data/content";
export default function Panel({ page, onClose }: { page: PortfolioPage; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { dialog?.close(); document.body.style.overflow = previousOverflow; };
  }, []);
  return (
    <dialog ref={ref} className="panel" aria-labelledby="panel-title" onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <div className="panel-top"><span className="panel-location"><span aria-hidden="true">✧</span> {content.siteName} <span className="panel-slash">/</span> {page.label}</span><button autoFocus className="close-button" onClick={onClose} aria-label="Close page and return to constellation"><span className="close-text">{content.returnLabel}</span><span className="close-icon" aria-hidden="true">×</span></button></div>
      <article className="panel-content" key={page.id}>
        <p className="eyebrow"><span className="tiny-star" aria-hidden="true">✧</span>{page.eyebrow}</p>
        <h2 id="panel-title">{page.title}</h2><p className="panel-intro">{page.description}</p>
        {page.paragraphs.map((paragraph) => <p className="body-copy" key={paragraph}>{paragraph}</p>)}
        {page.id === "projects" && <div className="project-list">{content.projects.map((project) => <section className="project" key={project.name}><div><h3>{project.name}</h3><span>{project.category}</span></div><p>{project.description}</p><span className="project-mark" aria-hidden="true">↗</span></section>)}</div>}
        {page.id === "skills" && <div className="skill-list">{content.skills.map((group) => <section key={group.name}><h3>{group.name}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></section>)}</div>}
        {page.id === "contact" && <div className="contact-list">{content.contacts.map((contact) => <a key={contact.name} href={contact.href} target={contact.name === "Email" ? undefined : "_blank"} rel={contact.name === "Email" ? undefined : "noopener noreferrer"}><span>{contact.name}<small>{contact.label}</small></span><span aria-hidden="true">↗</span></a>)}<p className="contact-note">{content.contactNote}</p></div>}
        <div className="panel-end" aria-hidden="true">· &nbsp; ✧ &nbsp; ·</div>
      </article>
    </dialog>
  );
}
