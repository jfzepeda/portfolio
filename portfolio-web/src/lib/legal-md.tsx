import { Fragment, type ReactNode } from "react";

// Minimal Markdown renderer for the legal documents in src/content/.
// Supports exactly what those files use: `#`/`##` headings, `-` lists,
// paragraphs, trailing-double-space line breaks, **bold**, bare URLs,
// [text](https/mailto) links and [placeholders] (highlighted so unfinished fields are impossible to miss).
// Everything is emitted as React elements — no HTML injection.

const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|mailto:)[^\s)]+\)|https?:\/\/[^\s)]+|\[[^\]]+\])/g;

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (!part) return null;
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\((.+)\)$/);
    if (link) {
      const external = link[2].startsWith("http");
      return (
        <a key={i} href={link[2]} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
          {link[1]}
        </a>
      );
    }
    if (part.startsWith("http")) {
      const url = part.replace(/[.,;]+$/, "");
      const tail = part.slice(url.length);
      return (
        <Fragment key={i}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            {url}
          </a>
          {tail}
        </Fragment>
      );
    }
    if (part.startsWith("[")) {
      return (
        <mark key={i} className="legal-todo">
          {part}
        </mark>
      );
    }
    return part;
  });
}

export const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export type LegalDoc = {
  title: string;
  toc: { id: string; label: string }[];
  body: ReactNode[];
};

export function parseLegalMarkdown(md: string): LegalDoc {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const body: ReactNode[] = [];
  const toc: LegalDoc["toc"] = [];
  let title = "";
  let para: string[] = [];
  let list: string[] = [];
  let key = 0;

  const flushPara = () => {
    if (!para.length) return;
    const parts = para.map((l, i) => (
      <Fragment key={i}>
        {inline(l.trim())}
        {i < para.length - 1 && /\s{2,}$/.test(l) ? <br /> : i < para.length - 1 ? " " : null}
      </Fragment>
    ));
    body.push(<p key={key++}>{parts}</p>);
    para = [];
  };
  const flushList = () => {
    if (!list.length) return;
    body.push(
      <ul key={key++}>
        {list.map((item, i) => (
          <li key={i}>{inline(item)}</li>
        ))}
      </ul>,
    );
    list = [];
  };

  for (const line of lines) {
    if (line.startsWith("# ")) {
      flushPara();
      flushList();
      title = line.slice(2).trim();
    } else if (line.startsWith("## ")) {
      flushPara();
      flushList();
      const label = line.slice(3).trim();
      const id = slugify(label);
      toc.push({ id, label: label.replace(/^\d+\.\s+/, "") });
      body.push(
        <h2 key={key++} id={id}>
          {label}
        </h2>,
      );
    } else if (line.startsWith("- ")) {
      flushPara();
      list.push(line.slice(2).trim());
    } else if (!line.trim()) {
      flushPara();
      flushList();
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();
  return { title, toc, body };
}
