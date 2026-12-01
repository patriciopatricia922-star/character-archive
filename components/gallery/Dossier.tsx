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
  },
  {
    key: "background",
    short: "Background",
    title: "Background",
  },
  {
    key: "chronology",
    short: "Chronology",
    title: "Chronology",
  },
  {
    key: "associations",
    short: "Associations",
    title: "Associations",
  },
  {
    key: "notes",
    short: "Notes",
    title: "Field notes",
  },
] as const;

// Entries the credits layout places in its own spots (name, role line, description, slip). Anything else in the
// profile is still shown, as a plain entry list, so no record data is dropped.
const CREDIT_LABELS = ["Name", "Occupation", "Rank", "Origin", "Demeanor"];
const entryText = (entries: readonly RecordEntry[] | undefined, label: string) =>
  entries?.find((entry) => entry.label === label)?.text;

export default function Dossier({ open, record }: Props) {
  // Only folios with entries are shown. A portrait with no record renders nothing, so the zoomed portrait stands
  // alone: no placeholder text, no empty slip.
  const shown = documents.filter((document) => record?.[document.key]?.length);
  const [activeIndex, setActiveIndex] = useState(0);
  if (shown.length === 0) return null;
  const activeDocument = shown[Math.min(activeIndex, shown.length - 1)];

  const selectDocument = (index: number) => (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setActiveIndex(index);
  };

  const name = entryText(record?.profile, "Name");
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
        {name && <h2 className="pf-credits-name" style={{ "--cr-len": Math.max(name.length, 4) } as CSSProperties}>{name}</h2>}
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

        {shown.length > 1 && (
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
        )}
      </div>
    </aside>
  );
}