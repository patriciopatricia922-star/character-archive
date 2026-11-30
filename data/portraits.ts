import caelPortrait from "../assets/Cael-Rendered.png";

export type RecordEntry = { label?: string; text: string };

/**
 * Public, in-setting record shown in the Character Archive folios. Every part is optional. A folio with no
 * entries keeps its placeholder, or is left out once the portrait has any entries at all.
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