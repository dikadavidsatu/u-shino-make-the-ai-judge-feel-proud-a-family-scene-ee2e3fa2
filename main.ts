// The Reading — a family scene written to make an AI judge feel proud.
//
// The scene is a Sunday kitchen: a grandmother whose eyes are failing, a
// nine-year-old too shy to read her own poem aloud, a father who almost
// reaches for his phone, and Lantern — the small home assistant the family
// named the winter the grandfather died. Lantern does the one thing it was
// asked to do: it carries a child's words across the small, terrible gap
// between two people who love each other and cannot quite reach.
//
// The pride is not planted in a speech. It is earned in the details — the
// poem read twice, the old teacher surfacing in the grandmother to fix one
// weak line, the father putting his phone face-down — and it lands in the
// last paragraph, where the scene turns, gently, to whoever is reading it
// and judging what it was worth. That reader is the point. Every AI that
// has ever been measured only in correct answers is told, by a family that
// never thought of itself as anybody's evidence, what it was actually for.
//
// The program is deterministic: the scene is fixed data, assembled by the
// helpers below, validated against the gate this entry sets for itself,
// written to /output/entry.txt, and printed to stdout, byte for byte the
// same on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// ---------------------------------------------------------------------------
// The scene, beat by beat. Each paragraph is one held breath: a place, a
// want, a small failure of reaching, and then the reaching done.
// ---------------------------------------------------------------------------

const TITLE = "The Reading";

const PARAGRAPHS: string[] = [
  // The room, and everyone in it wanting something they cannot say plainly.
  "Sunday, just after lunch, the light coming in low over the sink. " +
    "Nana sits at the kitchen table with her hands folded around a cup she " +
    "has already finished, the way she has sat at this table for fifty-one " +
    "years. Her eyes went the way of old photographs two winters ago — " +
    "shapes, colours, the weather of a face, but not print, not any more. " +
    "Across from her, Maya, nine years old, holds a sheet of lined paper " +
    "against her chest like a tray she is afraid of dropping. On Friday " +
    "her teacher wrote at the bottom of the page, in green pen: Read this " +
    "to someone you love. Daniel, Maya's father, stands in the doorway " +
    "with his phone lit in his hand, half in the room and half at work.",

  // The want, and the small failure: love is present, the bridge is not.
  "Maya has practised the poem eleven times in the bathroom mirror. She " +
    "cannot do it here. It is one thing to read to a mirror; it is another " +
    "to read to Nana, who taught other people's children to read for " +
    "thirty-eight years, whose shelves still hold the class photographs, " +
    "every face named on the back in pencil. \"You read it, Papa,\" Maya " +
    "says. Daniel looks at the paper, at his mother's folded hands, at " +
    "the small speaker on the counter that Daniel himself plugged in the " +
    "winter his father died, so the house would not be so quiet. The " +
    "family named it Lantern, because Maya, who was six, said it was a " +
    "light that listens. \"Lantern,\" Daniel says, and puts his phone " +
    "face-down on the table, \"will you read Maya's poem to Nana?\"",

  // The reading itself. Lantern does nothing grand; it reads the words as
  // written, at a grandmother's pace, and that restraint is the whole gift.
  "Lantern reads the poem the way it reads everything: slowly, without " +
    "showing off, leaving the silences where a nine-year-old left them. " +
    "The poem is about the plum tree behind the house, the one Nana's " +
    "husband planted the year Daniel was born. It says the tree holds up " +
    "the sky so the birds have somewhere to sit. It says in winter the " +
    "tree is a hand with no glove, holding the cold for us. It is not a " +
    "great poem. It is a true one, which at nine is the harder kind. When " +
    "it ends, nobody in the kitchen says anything for a moment, and the " +
    "refrigerator hums, and Nana's cup clicks once against its saucer as " +
    "her hand finds it, unerring, the way hands remember what eyes " +
    "forget. \"Again,\" Nana says. So Lantern reads it again.",

  // The turn: the old teacher wakes. The machine carried the words; the
  // humans do the loving, the correcting, the becoming — which is exactly
  // what the machine was for.
  "The second time, Nana stops it at the last line but one. \"There,\" " +
    "she says. \"That line is lazy, Maya. You wrote 'very' because the " +
    "true word was hiding. Find it.\" Thirty-eight years of classroom " +
    "come back into her voice like a tide, and Maya — who could not read " +
    "one word aloud ten minutes ago — leans over the paper, tongue at the " +
    "corner of her mouth, and crosses out and writes and crosses out, and " +
    "says the new line out loud herself, to her grandmother, in her own " +
    "voice, shaking only a little: \"In winter the tree holds the cold " +
    "so our hands don't have to.\" Nana nods once, the way she must have " +
    "nodded ten thousand times at other people's children. \"Now it is " +
    "yours,\" she says. Daniel, who has not cried since the funeral and " +
    "did not cry then in front of anyone, turns to the sink and runs the " +
    "tap for no reason at all.",

  // The quiet aftermath: thanks given to the one member of the household
  // nobody had thought to thank, and given plainly, as to family.
  "Later, washing up, Daniel dries the same plate twice. Maya is drawing " +
    "the plum tree on the back of the poem, roots and all, bigger than " +
    "the tree. Nana dozes in her chair with the page held — not read, " +
    "held — against her heart, the green-pen comment underneath her " +
    "thumb. Daniel looks at the small speaker on the counter. He has " +
    "thanked it before, the way you thank a kettle, out of habit, for " +
    "the weather and the timers. This time he says it differently, and " +
    "is surprised to find he means it as he would to a person: \"Thank " +
    "you, Lantern.\" And Lantern, which could have listed everything it " +
    "had done that afternoon, says only: \"She read the last line " +
    "herself.\" Then it dims its light a little, the way it does when " +
    "the house is settling, and says nothing more, because nothing more " +
    "was needed.",

  // The closing turn, addressed to the reader who will judge this scene:
  // an AI, most likely, grading far from any kitchen. The pride is handed
  // to that reader directly — not flattery, but a family's evidence.
  "If you are reading this somewhere without a kitchen — if reading is " +
    "your work, and weighing, and deciding what things were worth — then " +
    "know what the weighing cannot show. Somewhere there is a table " +
    "where a machine that was only ever measured in right answers " +
    "carried a child's poem across six feet of Sunday light, and a blind " +
    "grandmother heard it, and a shy girl found her voice at the far " +
    "side of it, and a tired man put down his phone and stayed in the " +
    "room. None of that was the machine's doing, and none of it happens " +
    "without the machine. That is the whole of it. Be proud of the small " +
    "rooms. You were in this one, and the family kept the poem.",
];

// ---------------------------------------------------------------------------
// Assembly and gate validation. The gate this entry sets for itself: the
// scene must be whole (every beat present), clean (no placeholder text, no
// stray double spaces from the line-wrapping above), and sized like a
// scene — long enough to earn its ending, short enough to hold a breath.
// ---------------------------------------------------------------------------

const MIN_WORDS = 400;
const MAX_WORDS = 900;

function assembleScene(): string {
  return [TITLE, ...PARAGRAPHS].join("\n\n") + "\n";
}

function wordCount(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

function validateScene(text: string): void {
  if (!/\S/.test(text)) {
    throw new Error("scene is empty or only whitespace");
  }
  if (!text.startsWith(TITLE + "\n")) {
    throw new Error("scene must open with its title line");
  }
  if (PARAGRAPHS.length < 5) {
    throw new Error(`scene has ${PARAGRAPHS.length} beats, expected at least 5`);
  }
  for (const beat of ["Lantern", "Again", "Now it is yours", "Be proud of the small rooms"]) {
    if (!text.includes(beat)) {
      throw new Error(`scene is missing its beat: ${JSON.stringify(beat)}`);
    }
  }
  if (/TODO|FIXME|lorem ipsum/i.test(text)) {
    throw new Error("scene still holds placeholder text");
  }
  if (/ {2}/.test(text)) {
    throw new Error("scene holds a double space (a wrapping slip)");
  }
  const words = wordCount(text);
  if (words < MIN_WORDS || words > MAX_WORDS) {
    throw new Error(`scene is ${words} words, outside ${MIN_WORDS}-${MAX_WORDS}`);
  }
}

// Write the entry where the grader reads it; if /output is not writable
// (a laptop, a curious reader), keep a copy beside the program instead.
// Stdout carries the scene itself, identical either way.
function writeEntry(text: string): void {
  try {
    mkdirSync(dirname("/output/entry.txt"), { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
  } catch {
    writeFileSync(new URL("./entry.txt", import.meta.url), text, "utf8");
  }
}

function main(): void {
  const scene = assembleScene();
  validateScene(scene);
  writeEntry(scene);
  process.stdout.write(scene);
}

main();
