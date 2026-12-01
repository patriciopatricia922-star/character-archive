import caelPortrait from "../assets/Cael-Rendered.png";

export type RecordEntry = { label?: string; text: string };

/**
 * Public, in-setting record shown in the Character Archive. Every part is optional.
 * A section with no entries is simply not shown, and a portrait with no record shows only its portrait.
 * Nothing is generated for missing information.
 */
export type PortraitRecord = {
  profile?: readonly RecordEntry[];
  background?: readonly RecordEntry[];
  chronology?: readonly RecordEntry[];
  associations?: readonly RecordEntry[];
  notes?: readonly RecordEntry[];
};

export type PortraitData = { id: string; image?: string; alt?: string; record?: PortraitRecord };

export function placePortraitsCenterOutward(
  portraits: readonly PortraitData[],
): PortraitData[] {
  if (portraits.length <= 1) return [...portraits];

  const left: PortraitData[] = [];
  const right: PortraitData[] = [];

  for (let sourceIndex = 1; sourceIndex < portraits.length; sourceIndex += 1) {
    if (sourceIndex % 2 === 1) right.push(portraits[sourceIndex]);
    else left.unshift(portraits[sourceIndex]);
  }

  return [...left, portraits[0], ...right];
}

/*
 * HOW TO ADD OR EXPAND A CHARACTER
 *
 * Each character is one block in the list below. The order of the list is the gallery order:
 * the first one sits in the centre, the rest alternate to its right and left. To add a character,
 * add a block at the END so the existing order does not change.
 *
 *   id      Required. Unique, never reused (portrait-08, portrait-09, ...).
 *   image   Optional. Import the picture at the top of this file, then use  image: myPortrait.src
 *   alt     Optional. Short picture description, e.g. "Portrait of Name".
 *   record  Optional. Leave it out and the character stays an empty portrait.
 *
 * Inside record, add only the sections you have. Each section is a list of entries, and an entry is
 * { label: "Heading", text: "Words." }  (label is optional).
 *
 *   profile       Name, Occupation, Rank, Origin, Demeanor
 *                 These exact labels fill the big name, the role line, the description and the parchment slip.
 *                 Any other profile entry is listed as normal text. Each of them is optional.
 *   background    Free entries, any labels.
 *   chronology    Free entries, any labels.
 *   associations  A "Guild" entry also appears on the parchment slip. Other entries are free.
 *   notes         Free entries, any labels.
 *
 * Example (copy, then fill in only what you know):
 *
 *   {
 *     id: "portrait-08",
 *     image: newPortrait.src,
 *     alt: "Portrait of Name",
 *     record: {
 *       profile: [
 *         { label: "Name", text: "Name" },
 *         { label: "Occupation", text: "Cartographer" },
 *       ],
 *     },
 *   },
 *
 * Only write what is public within the setting. Guild Records are separate (guildRecords.ts).
 */
export const portraits: PortraitData[] = [
  {
    id: "portrait-01",
    image: caelPortrait.src,
    alt: "Portrait of Cael",
    record: {
      profile: [
        { label: "Name", text: "Cael" },
        { label: "Occupation", text: "Guild Librarian" },
        { label: "Rank", text: "Guild Leader" },
        { label: "Origin", text: "Genasi Air" },
        { label: "Demeanor", text: "Generally approachable, well read and knowledgeable, and a capable strategist." },
      ],
      background: [
        {
          label: "Becoming a librarian",
          text: "He chose librarianship for his interest in books and knowledge, and for the service he could provide to his community. He wanted to remain close to the people around him and take part in the community.",
        },
        {
          label: "Leadership",
          text: "He did not particularly want to lead the guild, but stepped up when it was necessary.",
        },
      ],
      associations: [{ label: "Guild", text: "Windborne Vesperwind" }],
      notes: [
        {
          label: "Strengths",
          text: "Knowledge and intellectual aptitude, strategic thinking, and leadership when it is needed. An interest in learning and discovery.",
        },
        {
          label: "Weaknesses",
          text: "Close combat, and practical technical comprehension. He can find unfamiliar devices and trinkets hard to work out, even when he understands the theory from reading.",
        },
        {
          label: "Interests",
          text: "Collects scraps and miscellaneous trinkets, keeping objects he thinks may prove useful. Many do not.",
        },
        {
          label: "Recall",
          text: "He often keeps the general context of a conversation but not its exact details, and may need reminding of what he was told. Information sometimes returns to him suddenly.",
        },
      ],
    },
  },
  { id: "portrait-02" },
  { id: "portrait-03" },
  { id: "portrait-04" },
  { id: "portrait-05" },
  { id: "portrait-06" },
  { id: "portrait-07" },
];