import { useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import type { PortraitRecord, RecordEntry } from "../../data/portraits";

type Props = {
  open: boolean;
  portraitId: string;
  record?: PortraitRecord;
};

const documents = [
  {
    key: "profile",
    short: "Profile",
    title: "Character profile",
    category: "Identity",
    empty: "Identity details have not been added to this record.",
  },
  {
    key: "background",
    short: "Background",
    title: "Background",
    category: "History",
    empty: "No background material has been filed for this character.",
  },
  {
    key: "chronology",
    short: "Chronology",
    title: "Chronology",
    category: "Timeline",
    empty: "No dated events have been added to this chronology.",
  },
  {
    key: "associations",
    short: "Associations",
    title: "Associations",
    category: "Connections",
    empty: "No relationship records have been filed.",
  },
  {
    key: "notes",
    short: "Notes",
    title: "Field notes",
    category: "Observations",
    empty: "No marginal notes have been recorded.",
  },
] as const;

// Entries the credits layout places in its own spots (name, role line, description, slip). Anything else in the
// profile is still shown, as a plain entry list, so no record data is dropped.
const CREDIT_LABELS = ["Name", "Occupation", "Rank", "Origin", "Demeanor"];
const entryText = (entries: readonly RecordEntry[] | undefined, label: string) =>
  entries?.find((entry) => entry.label === label)?.text;

export default function Dossier({ open, portraitId, record }: Props) {
  // A portrait with no record keeps all five placeholder folios. Once it has a record, only the folios that have
  // entries are shown, so an empty page never sits beside real ones.
  const filled = documents.filter((document) => record?.[document.key]?.length);
  const hasRecord = filled.length > 0;
  const shown = hasRecord ? filled : documents;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDocument = shown[activeIndex];

  const selectDocument = (index: number) => (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setActiveIndex(index);
  };

  // Opening-credits layout: used when the record names the character. Other portraits keep the paper stack.
  const name = entryText(record?.profile, "Name");
  if (hasRecord && name) {
    const occupation = entryText(record?.profile, "Occupation");
    const rank = entryText(record?.profile, "Rank");
    const origin = entryText(record?.profile, "Origin");
    const guild = entryText(record?.associations, "Guild");
    const demeanor = record?.profile?.find((entry) => entry.label === "Demeanor");
    const role = [occupation, rank].filter(Boolean).join(" \u2014 ");
    const slip = [
      ["Rank", rank],
      ["Occupation", occupation],
      ["Origin", origin],
      ["Guild", guild],
    ].filter((fact): fact is [string, string] => Boolean(fact[1]));
    const entries = record?.[activeDocument.key] ?? [];
    const isProfile = activeDocument.key === "profile";
    const listed = isProfile ? entries.filter((entry) => !CREDIT_LABELS.includes(entry.label ?? "")) : entries;

    return (
      <aside
        className="pf-dossier"
        data-layout="credits"
        data-open={open}
        aria-hidden={!open}
        aria-label="Character archive"
        inert={!open}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pf-credits-fade" aria-hidden="true" />
        <div className="pf-credits">
          <h2 className="pf-credits-name" style={{ "--cr-len": Math.max(name.length, 4) } as CSSProperties}>{name}</h2>
          {role && <p className="pf-credits-role">{role}</p>}

          <div className="pf-credits-body" role="region" aria-label={activeDocument.title} tabIndex={0}>
            <div className="pf-credits-view" key={activeDocument.key}>
              {isProfile && (demeanor || slip.length > 0) && (
                <div className="pf-credits-profile">
                  {demeanor && (
                    <div className="pf-credit-entry pf-credit-lead">
                      <span className="pf-credit-label">{demeanor.label}</span>
                      <p className="pf-credit-text">{demeanor.text}</p>
                    </div>
                  )}
                  {slip.length > 0 && (
                    <dl className="pf-slip">
                      {slip.map(([label, value]) => (
                        <div key={label} data-fact={label.toLowerCase()}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              )}
              {listed.length > 0 && (
                <div className="pf-credit-entries">
                  {listed.map((entry, entryIndex) => (
                    <div className="pf-credit-entry" key={`${entry.label ?? ""}-${entryIndex}`}>
                      {entry.label && <span className="pf-credit-label">{entry.label}</span>}
                      <p className="pf-credit-text">{entry.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <nav className="pf-credits-timeline" aria-label="Record sections">
            {shown.map((document, index) => (
              <button
                key={document.key}
                type="button"
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={selectDocument(index)}
              >
                <span className="pf-credits-dot" aria-hidden="true" />
                <span className="pf-credits-tick">{document.short}</span>
              </button>
            ))}
          </nav>
        </div>
      </aside>
    );
  }

  return (
    <aside
      className="pf-dossier"
      data-open={open}
      aria-hidden={!open}
      aria-label="Character archive documents"
      inert={!open}
      onClick={(event) => event.stopPropagation()}
    >
      <div className="pf-dossier-stack">
        <div className="pf-paper-stack" aria-label="Document stack">
          {shown.map((document, index) => {
            const depth = (index - activeIndex + shown.length) % shown.length;
            const active = depth === 0;
            const entries: readonly RecordEntry[] | undefined = hasRecord ? record?.[document.key] : undefined;
            return (
              <button
                key={document.category}
                type="button"
                className="pf-paper"
                style={{ "--depth": depth } as CSSProperties}
                data-active={active}
                aria-label={`${document.category}: ${document.title}`}
                aria-pressed={active}
                aria-describedby={active ? `pf-paper-copy-${index}` : undefined}
                onFocus={() => setActiveIndex(index)}
                onClick={selectDocument(index)}
              >
                <span className="pf-paper-content" aria-hidden={!active}>
                  <span className="pf-paper-kicker">
                    <span>Character archive</span>
                    <span>{String(index + 1).padStart(2, "0")} / {String(shown.length).padStart(2, "0")}</span>
                  </span>
                  <span className="pf-paper-rule" />
                  <span className="pf-paper-category">{document.category} record</span>
                  <span className="pf-paper-title">{document.title}</span>
                  <span className="pf-paper-id">Reference · {portraitId}</span>
                  {entries ? (
                    <span className="pf-paper-entries" id={`pf-paper-copy-${index}`}>
                      {entries.map((entry, entryIndex) => (
                        <span className="pf-paper-entry" key={`${entry.label ?? ""}-${entryIndex}`}>
                          {entry.label && <span className="pf-paper-entry-label">{entry.label}</span>}
                          <span className="pf-paper-entry-text">{entry.text}</span>
                        </span>
                      ))}
                    </span>
                  ) : (
                    <>
                      <span className="pf-paper-copy" id={`pf-paper-copy-${index}`}>{document.empty}</span>
                      <span className="pf-paper-note">awaiting archive material</span>
                    </>
                  )}
                  <span className="pf-paper-foot">Archive copy · {document.category}</span>
                </span>
                {!active && (
                  <span className="pf-paper-edge" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")} · {document.category}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <p className="pf-paper-caption" aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")} / {String(shown.length).padStart(2, "0")} · {activeDocument.category}
        </p>
      </div>

      <nav className="pf-document-index" aria-label="Choose a document">
        {shown.map((document, index) => (
          <button
            key={document.category}
            type="button"
            aria-label={`Open ${document.category} document`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={selectDocument(index)}
          >
            {String(index + 1).padStart(2, "0")}
          </button>
        ))}
      </nav>
    </aside>
  );
}