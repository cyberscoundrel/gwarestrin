/**
 * A chat agent's one way to put a note on the graph: file_note takes the note in at its person's position and a worker
 * files it; note_result says what came of it. Registered by createServer (server.js) for identities that write and
 * hold no graph role.
 */
import { z } from "zod";
import { fileNote, noteResult } from "./ingest.js";

export const NOTE_TOOL = "file_note";
export const NOTE_RESULT_TOOL = "note_result";

export const FILE_NOTE_HELP = `Put a note on the knowledge graph for the person you work for. note: what to keep, in plain words, theirs where they
matter, with what a reader needs to understand it later (who, which job or machine, when). A worker then files it: it
links the note to the people, things, kinds and earlier notes it is about, and updates what it makes out of date.

Use it in two cases, and only for what the person asked you to keep or agreed to when you asked:
1. The person tells you something to keep, or says yes when you offer to note it.
2. The knowledge graph and the outside data sources don't hold what you need. Tell the person so and ask whether to ask
   others. If they say yes, file the question as a note: what isn't known, who needs it and what for, in the person's
   words. Others on this graph come across it in their own work. Don't say that anyone has the answer.

The note is seen from the person's own position and above. This returns at once with a reference; filing usually takes
two to five minutes. Call note_result with the reference to see what was created and changed. The same note
sent again is the same note.`;

export const NOTE_RESULT_HELP = `What became of a note you put on the graph with ${NOTE_TOOL}: whether it is filed yet, and, once it is, what filing made
of it: the instances it created, what it linked the note to, the relationships it stated, and the earlier notes it
linked or changed. Filing usually takes two to five minutes: if it isn't done, carry on and look again later.`;

export function registerNoteTools(server, { identity, scope, need }) {
  const reply = (v) => ({ content: [{ type: "text", text: JSON.stringify(v) }] });
  server.tool(
    NOTE_TOOL,
    FILE_NOTE_HELP,
    {
      note: z.string().min(3),
      title: z.string().max(200).optional().describe("a few words; taken from the note when left out"),
      valid_until: z.string().optional().describe('only for what stops mattering on a date: an ISO date, or "7d"'),
    },
    async (args) => (need("write"), reply(await fileNote(args, identity, scope))),
  );
  server.tool(NOTE_RESULT_TOOL, NOTE_RESULT_HELP, { reference: z.string().min(1).max(80) }, async (args) => (need("read"), reply(await noteResult(args, identity, scope))));
}
