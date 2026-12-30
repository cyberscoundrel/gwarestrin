# The December framework: design as the final test harness has it

This document describes the knowledge-graph framework as it stands at the end of the test rounds. The source is the harness in `graph-rag/eval/connect-1/` on branch `claude/oracle-signals` (commit e64dea6), plus the earlier round folders beside it where a step's last version was not copied forward.

How to read it:

- Lines marked **Owner** are the project owner's own words, verbatim. Everything else (thresholds, limits, prompt wording, mechanisms) is how the harness behaves, and is not presented as the owner's decision.
- Where a report and the code disagree, the code is followed. Section 5.2 lists the disagreements.
- All examples are invented. No name, table, column or value from the shop's systems appears here.

Two steps are not in `connect-1` in their last form. Discovery ended in `discovery-4`, `-5` and `-6`. Class analysis ended in `recovery-4`. Each is marked where it is described.

---

## 1. Purpose

The graph connects what people write in notes to the things, kinds of things and data sources those notes concern. An agent that asks a question later should get everything that bears on it, not only the notes that match its words. The shop's own systems remain the place to look up records.

> **Owner:** "the whole idea of the graph structure is that data is supposed to be as connected as possible with anything relevant so that when an agent does retrieval it gets loads of relevant information"

> **Owner:** "you want the graph to be as interconnected as possible because on retrieval you want any tangentially relevant context like things 1 - n connections away from direct relevant nodes so the agents have complete awareness, you obviously dont want to be so connected that things that have no relationship to each other have meaningless connections"

The work is split into phases that do not mix:

| Phase | What it does | May change the classes? |
|---|---|---|
| Discovery | Turns a person's outline into classes and maps them to data sources | Yes, it creates them |
| Exploration | Fills selected classes with instances from the sources | No |
| Taking in a note | Links one note to what exists, makes missing instances, flags them to sources, replies | No |
| Connecting pass | Adds connections that note-by-note filing missed | No |
| Class analysis | Proposes changes to the classes | Proposes only; nothing is applied |
| Retrieval | Answers a question by walking the graph, and optionally reading the sources | No |

### 1.1 Words used

| Word | Meaning here |
|---|---|
| Class | A kind of thing in the organization. |
| Subclass | A narrower class under a parent class. |
| Instance | One particular member of a class. The harness also says "node" for an instance, and sometimes "member". This document says instance. |
| Oracle | A node that stands for one data source. "Data source" means the real system behind it. |
| Note | A short text a person wrote. The harness stores it as one "section"; the two words mean the same stored item. This document says note. |
| Exploration note | A short text an exploration agent wrote about one instance. Stored like a note, but kept apart from people's notes. |
| Relationship | Any stored connection between nodes. |
| Membership | An instance belonging to a class. |
| Flagging | Relating an instance to the oracle its kind of record is likely held in. |
| Caller | The agent that received a note and asked the graph to take it in. |
| Worker | The agent on the graph's side that files one note. |
| Decision model | "Jev", a model that answers one yes/no question with a probability. |
| Replaced | Kept as history and no longer current. |

---

## 2. The four kinds of node

### 2.1 Class

A class is a kind of thing in the organization. Classes form a hierarchy, and a class may have several parents.

| Field | Content |
|---|---|
| `name` | Its identity. Compared without regard to case, spacing or underscores. |
| `parents` | Zero or more class names. |
| `description` | One line saying what its members are. |
| `oracles` | The oracles discovery indicated for it. May be empty. |
| `sources` (tree file) | For each source: the oracle, the table, and a read that lists every member. |
| `outline_line`, `line` (tree file) | The line of the person's outline it came from, as stated and as matched by code. |
| `populate` (tree file) | Whether exploration should fill it. |

Six classes are given and are always present: **agent**, **commitment**, **event** and **resource** as roots, with **decision** and **action** under event. All others are made by discovery. During note-taking the classes are read-only.

> **Owner:** classes copied from tables are "abstractions that are only meaningful to the erp software it comes from".

*Replaced:* in round `signals-r3` the worker could ask for a subclass while filing a note. The result was a lopsided hierarchy, so the call was removed in `signals-r4`. Its code is still in `graph.mjs`, but no agent can reach it.

### 2.2 Oracle

An oracle stands for a data source. It is its own kind of node, not a class and not an instance.

| Field | Content |
|---|---|
| `oracle` | Its name, which is its identity. |
| `description` | What the source holds, in plain words. |
| `interfaces` | The names of its read calls and write calls. |
| `conventions` | Notes on how the source is organized, how to read it and how to write to it. |

**How many.** One per data source. The harness has three (production, people and trade), all cut from one synthetic database.

**Who makes it.** A person or setup script, in a file (`model/oracles.json`). No agent creates or changes one. The graph holds no address, credential or client for the source.

**How a class comes to carry one.** Discovery names, for each class, the source and table that hold its members. Code keeps only sources whose table really belongs to the named oracle, and records the resulting oracle names on the class. Three outcomes are normal:

- **no oracle**: a kind that no system records, such as a storage place that people only mention in notes;
- **one oracle**: the common case;
- **several oracles**: usually a class that gathers more than one kind.

**The relationship from an instance to an oracle.** It has two states:

| State | Carries | Means |
|---|---|---|
| `likely` | oracle, optional score, made by, made at | Records of this kind are kept there. No row is known. |
| `resolved` | the above, plus table, key, resolved at, resolved by | The instance stands for exactly this row. |

`made_by` says what created it:

| `made_by` | Created by |
|---|---|
| `class node` | Code, because the instance's class carries exactly one oracle. No score. |
| `class node, score` | The decision model, choosing among the several oracles its class carries. |
| `class evidence` | Code, because all resolved instances of its class point to one oracle. |
| `score` | The decision model, choosing among all oracles. |
| `signal` | A read the caller handed back for an oracle the instance was not yet related to. |
| `exploration` | An exploration agent. Resolved from the start. |
| `seed` | A test device only (section 8). |

A `likely` relationship becomes `resolved` only when a caller hands back a read with the row's key. A write to the source never resolves anything. An instance has at most one relationship per oracle.

### 2.3 Instance

An instance is one particular member of a class: one person, one machine, one job.

| Field | Content |
|---|---|
| `id` | `i1`, `i2` and so on. |
| `names` | Every way its name has been written. The first is the main one. |
| `description` | Optional, up to 300 characters. |
| `classes`, `class_history` | Its memberships, and how they changed. |
| `relationships` | Its relationships to oracles (section 2.2). |
| `evidence`, `scores`, `scored_by`, `scored_as` | What flagging saw and decided. |
| `signals` | Reads that found its row, writes made for it, dated "looked for, not found" marks, and settled same-name marks. |
| `made_by`, `made_in`, `made_at`, `explored_by` | Its origin. |
| `merged_into` | Set when it turned out to be the same row as another instance. |

**Identity.** Oracle, table and key together, and only once resolved. Before that, an instance is known by its id and is told apart by name and class.

**Who creates it.** The worker, when a note names something not in the graph; or an exploration agent, for a source row.

**Merging.** If a hand-back shows that two instances stand for the same row, the later is merged into the earlier. Names, note links, signals, oracle relationships and instance-to-instance relationships move across. A relationship left joining an instance to itself is dropped. Relationships with a class at one end (section 3) are not moved.

### 2.4 Note

A note is stored whole, as one item, even if it arrived in several parts. It is not an instance.

| Field | Content |
|---|---|
| `id` | `s1`, `s2` and so on; exploration notes are `e1`, `e2`. |
| `note` | The note's own id, as the caller supplied it. |
| `writer`, `day`, `title`, `text` | As received. The models are never shown the writer in the note text they file. |
| `about` | Its links to instances and classes. |
| `history` | Earlier versions of the text, each with the note that changed it and the time. |

> **Owner:** "notes need to be changeable"

**Exploration notes** use the same shape with writer `exploration`. They describe one instance from its row, in at most 800 characters. They appear when a worker searches for or opens an instance. They are not returned by note search, not linkable as earlier notes, and not part of the neighbourhood at retrieval.

---

## 3. Every kind of relationship

> **Owner:** "linking is not happening between notes and classes and only between notes and instances, instances and notes should be linkable to other classes"

> **Owner:** "it may or may not be an instances of multiple classes but it might have another kind of relationship to other classes that is not instantiation"

> **Owner:** "yes notes should relate to other notes if they are relevant to each other"

> **Owner:** relationships are "One edge with words".

| Relationship | Ends | Carries | Made by | Replace or end |
|---|---|---|---|---|
| Note is about instance | note, instance | nothing more | worker; also made automatically by a new instance, an added class, or a relationship between an instance and a class | moves only when a same-name mark is settled or instances are merged |
| Note is about class | note, class | optional words, up to 80 characters | worker | no |
| Membership | instance, class | history of changes | worker or exploration | moved down to a narrower class; never simply removed |
| Subclass | class, parent class | nothing more | discovery | no |
| Relationship between instances (`x…`) | instance, instance | words up to 60 characters, dependency, note it came from, who, when | worker or exploration | yes, replaced |
| Relationship with a class (`y…`) | instance and class, or this note and class | the same | worker | yes, replaced |
| Note link (`nl…`) | a later note, an earlier note | words up to 60 characters, when | worker; or code, with the words "changes", when one note updates another | no |
| Added connection (`ac…`) | any two of note, instance, class, except two classes | words up to 80 characters, the notes it rests on, the visit that made it, when | connecting pass | no call; a reader skips one marked `removed`, but nothing sets that mark |
| Instance to oracle | instance, oracle | state, score, maker, and table and key when resolved | code, decision model, exploration, or the caller's hand-back | `likely` becomes `resolved`; never ended |

**Refused combinations.** Two classes are never related to each other by a worker or by the pass. A worker cannot use the free-form relate call between a note and an instance, because the plain link covers that, nor between two notes, because the note link covers that.

**Dependency.** Relationships `x…` and `y…` say "none", "a depends on b" or "b depends on a". Exploration never states one. The dependency is shown to the worker, but not to the connecting pass or the answering agent, which see only the words.

**Replacing.** The worker names the old relationship and gives the new one in full. The new one is made, and the old one is kept, marked with what replaced it, in which note and when. A relationship that has already been replaced cannot be replaced again. Nothing can end a relationship without a successor.

**Ambiguity.** When a note is linked to an instance and another live instance sharing a class has the same name once punctuation and spacing are removed, the link is still made and a mark is stored. The reply names the other instance. The caller may settle the mark by saying which one is meant, and the link moves if needed. An unsettled mark simply stays. This whole mechanism works only when hand-back is on (section 4.4, step 7), and it was off in the final runs.

---

## 4. The life cycle, step by step

> **Owner:** "you need discovery and exploration as distinct phases of pre structuring the graph within the framework and then populating it, one agent to structure class hierarchy and then one subagent per class to create entities like instances and notes from the data sources that are indicated by the node"

### 4.0 The example used throughout

An invented shop has three systems. Its graph already holds:

- classes including *employee*, *machine*, *equipment*, *production job* and *storage place*;
- `i4` "Harbuck lathe", a machine, resolved to its row in the production system by exploration;
- `i9` "Osk", an employee, resolved to a row in an employee table in the people system;
- note `n31`: "The Harbuck lathe runs Brask-7 plates every Monday.", linked to `i4`.

A new note, `n32`, arrives:

> "The Brask-7 fixture plate cracked on the Harbuck lathe. Osk can't start job 9-Quill until a new plate is cut. Plates now run on Wednesdays, not Mondays."

### 4.1 The person's outline

> **Owner:** "row count is a crude and bad metric ... really what you want just as much as data sources is actual direction from human input, so basically a rough outline of the structure to grow off of based on what the people who are involved at a high level determin are good abstractions"

**Starts it:** a person writes a short text before anything else exists.

**Form.** Headings that match the four roots, with a line per kind. Each line ends with one of three statements: "In the graph from the start", "Leave in our systems", or "No system holds these". The first sets the populate mark to true and the others to false. This is how the owner's rule on what to hoist is applied:

> **Owner:** "the exploration should only be populating instances where the count is very constrained, number of buildings available to an organization is naturally finite to a degree that it is useful to hoist them into the graph without cluttering"

Three outlines were tested: full (twelve lines), half (five lines removed) and bare (four headings with one sentence each). The final graphs grew from the **bare** outline. All three were written for the tests, not by the people of a real shop.

> **Owner:** "the process is going to need to be able to handle if lots of subclasses are missing and the inheritance tree is not born out completely in data and still end up cohesive and grounded"

**Hands on:** the outline text, given verbatim to discovery.

### 4.2 Discovery

> **Owner:** "the discovery process needs to be able to distill useful abstractions from the data sources, even if a count is low it needs to be able to use context clues"

> **Owner:** "it feels like exploring a bunch of mcps and coming up with a structure should be well within the limits of what most recent models should be capable of"

Two forms reached the end of the tests. The class tree under every graph from `discovery-5` to `connect-1` is the same file, and it came from form A.

#### Form A: survey, five structuring passes, one merge (`discovery-4`, `discovery-5`)

**1. Survey.** One agent looks for clues that the organization treats something as a kind of thing. It proposes no classes. It is told "A low count does not matter".

| Clue type | What it is |
|---|---|
| `category` | A type or status with a few values used to sort members |
| `referenced_by` | Which other records point at this one |
| `vocabulary` | Words people typed that name a kind |
| `lasting` | Whether members are still referred to long after they were made |
| `crosses_systems` | The same thing appearing in two sources |
| `named_not_held` | Things the data mentions that have no record of their own |

Code then checks every clue against the rows. A clue whose cited place, values or keys do not exist is **contradicted** and dropped. A partly confirmed one is kept and marked **unverified**. The rest are **verified**.

**2. Structuring.** One agent per survey gets the framework, the six given classes, the outline, the oracle descriptions and the checked clues. It answers with classes and proposals. A kind the outline lacks may become a class if checked clues support it; otherwise it is a proposal. A kind that no table holds may be a class with no source. In this step, a class that matches no outline line takes the line and the populate mark of its nearest ancestor that has one.

**3. Merge.** One agent gets all five trees, their proposals, every clue that was not contradicted, the outline and the read calls. It makes one tree. For each class it lists the passes that had it, the clues it rests on, and why it chose where passes disagreed.

#### Form B: one plain agent (`discovery-6`)

One agent gets a short instruction, the outline and the read calls, and uses its own judgement. It is far cheaper and gave equal results in note-taking. It found none of the kinds that no table holds (section 7). Its outline lines did not match in code, because of an example in the answer format, so that round used the populate marks the agent stated.

*Replaced:* `discovery-2` and `discovery-3` made a class only for what the outline named and returned everything else as proposals. That prompt is the one still in `connect-1/prompts.mjs`, and `phases.mjs --discover` runs it. The survey module is also in `connect-1`, but its runner and the merge are not.

#### The calls, in every form

| Call | Arguments | Returns |
|---|---|---|
| `<oracle>_describe_entities` | none | That source's tables and their fields |
| `<oracle>_read_records` | table, filter, count | Rows |

A call that names another source's table is refused. There are no write calls.

#### What code decides

The agent's JSON answer goes through `treeOf`:

- the six given classes are always present; an answer class with a given name adds its sources, outline line and description to the given class;
- a class with no name, or listed twice, is dropped;
- the stated outline line is matched to a real line, and **the line, not the agent, sets the populate mark**; a disagreement is recorded, and no matching line means "do not populate";
- a source whose table does not belong to its oracle is dropped;
- an unknown parent is dropped; a class left with no parent goes under resource; a parent that would close a loop is dropped;
- the tree is usable if it has at least one class beyond the six. An unusable answer is retried once in the single-agent runners (`phases.mjs`, `one.mjs`), but not in the survey and merge runners.

**The model decides** the classes, their names, parents, descriptions and sources.

**Hands on:** the tree file. Proposals are written to the file, and nothing acts on them.

### 4.3 Exploration

**Starts it:** a usable tree. One agent runs per class that is marked populate, has at least one source, **and has no subclass**. Up to four run at once.

*Replaced:* `discovery-2` also explored parent classes, so parents and children competed for the same rows. Leaf-only came in `discovery-3`.

**Context given:** its own class only: name, parents, description, sources and the read that lists every member.

| Call | Arguments | Code checks |
|---|---|---|
| `explore_new_instance` | names, table, key | The table belongs to one of the class's oracles; a name, table and key are given; no instance already stands for that row |
| `explore_note` | instance, text | The instance is one this agent made; 1 to 800 characters |
| `explore_relate` | a, b, how | Both are its own instances and differ; words of 1 to 60 characters |
| read calls | as in discovery | Only the class's own oracles |

**What code decides.** After the agent stops, code runs the class's list read itself. If that fails, it reads the whole table. Any row with no instance is handed back to the agent once. Code also compares the list read with an unfiltered read, but only reports a difference; it does not act on it.

**The model decides** the names, the note text and the relationships within its class.

**Hands on:** resolved instances, one exploration note for each, and some relationships. Note-taking starts from this graph. In the example, this is where `i4` and `i9` came from. *Storage place* has no source, so it stays empty until a note mentions one.

### 4.4 Taking in a note

> **Owner:** "the class hierarchy really should be analyzed and modified separately from the process of ingesting notes from calling agents, right now all that matters on immediate ingestion is that the new or existing node gets relationships to the proper classes and instances that exist in the current structure and get flagged to the correct oracles immediately after and then respond with what was created to the caller, the relationships made between the new node and classes and instances is signal for whatever agent comes along later"

**Starts it:** a caller hands over a note. Notes are taken strictly one at a time, in this order:

> find candidate classes → gather candidates → store the note → worker files it → flag to oracles → reply → caller acts on the sources

#### Step 1. Find the candidate classes

The decision model is asked, class by class from the roots down, whether the note refers to or says something about at least one member of the class. A class passes at **0.05** or more, and its subclasses are asked only if it passes. A class with subclasses is described together with its direct subclasses, so that a broad parent is not missed.

*Example:* resource, machine, equipment, agent, person, employee, commitment and production job pass. Storage place does not.

#### Step 2. Gather the candidate pool

By code: the classes reached, every live instance under them or their subclasses, and every instance one relationship away from those. The one-step hop follows instance-to-instance relationships only. It also follows ones that have been replaced.

#### Step 3. The worker files the note

> **Owner:** "keep the candidate pool large but not actually give it in context and instead have the linking agent filter and search through it, only putting class structure in context but limit the amount of instances"

**Context given:** the note's title and text, and the candidate classes, each with its parents, description and the number of instances under it. Some classes also show one example instance: at most ten in all, taking classes in score order, and choosing the instance most notes are about. The rest of the pool is only counted.

*Replaced:* up to `signals-r4` the whole pool was in the prompt. `signals-r5` moved it behind calls.

| Call | Arguments | What code checks or refuses | Returns |
|---|---|---|---|
| `graph_search_instances` | text, optional class | Searches the pool only; the class must be a candidate | Up to 10: id, names, classes, oracle line, and the first sentence of the exploration note |
| `graph_list_instances` | class, page | The class must be a candidate; the page must exist | 20 a page, most-written-about first |
| `graph_get_instance` | id | Must be in the pool or made in this note | Names, classes, oracle line, description, current relationships with ids, number of notes, the 5 latest notes' first lines, exploration notes |
| `graph_link` | instance or class; optional words for a class | Must be a candidate, or made in this note; not a merged instance | Linked, and a same-name warning when that is on |
| `graph_new_instance` | classes, name | Every class a candidate; name of 1 to 80 characters; refused if a live instance sharing a class already has that name, ignoring case and spacing; a class given together with one below it is dropped without an error | New id and classes; the note is linked to it |
| `graph_add_class` | instance, class | Both must be candidates; a class below a current one moves the instance down; a class above a current one is "already implied" | The new memberships; the note is linked |
| `graph_update_instance` | instance, extra name, description | Candidate only; at least one of the two; description cut at 300 | The names |
| `graph_relate` | a, b, how, dependency | See below | The relationship's id |
| `graph_replace_relationship` | old relationship, then as relate | The old one exists and is still current; the new one passes the same checks | Old and new ids |
| `graph_search_notes` | text | Notes filed before this one only | Up to 10: id, day, first line |
| `graph_read_note` | note | Earlier notes only | Full text, its links, its note links |
| `graph_list_notes` | instance | The instance exists; it need **not** be a candidate | Every earlier note on it, newest first, with current text |
| `graph_link_note` | note, how | Earlier only; words of 1 to 60 characters; one link per pair | The link's id |
| `graph_update_note` | note, whole new text | Earlier only; 1 to 2,000 characters; must differ | The new text; the old version is kept |

**Checks in `graph_relate`:**

- two instances: both exist and are live, they differ, and the pair has not already been related in this note. They do **not** have to be candidates;
- a class at one end: the class and any instance must be candidates, and the other end is an instance or the words "this note";
- in both cases: words of 1 to 60 characters, and a dependency from the fixed list.

**How names match** (`match.mjs`, code only), best first:

1. the same name once case, spacing and punctuation are ignored;
2. one name contained whole in the other;
3. a shared significant word or number.

Common shop words such as "job", "order" and "machine" do not count as significant. Ties go to the instance more notes are about, then the most recently linked, then the older.

*Dropped:* a guard that held back new instances with a close name (`signals-r5`: it prevented no duplicates); ordering search results with the decision model (`signals-r6`: no better); and a rule that refused a link to a class when the note was already linked to a member of that class (`discovery-8`, dropped in `retrieval-1` because it refused a good link). The last one is still in the code, switched off by the runner.

**Similar-meaning search.** `graph_search_notes` can also add notes by embedding similarity: 5 by words, then up to 10 in all by meaning. This was one test arm (`retrieval-1`, arm C) and is off by default.

**Limits.** In the final runs the worker had no turn limit and no output limit. The only stop was fifteen minutes with no data arriving. In the code, the default without the `--nocap on` switch is still 12 turns and 16,384 output tokens.

> **Owner:** "why would you ever want a token limit on a process that is inherently non deterministic in time and complexity"

**Code decides** what is a candidate, what is refused, and the placement rules. **The model decides** what the note is about, what is new, which relationships it states, and which earlier notes it bears on or makes out of date.

*Example.* The worker:

- searches for "Harbuck" and "Osk" and links `i4` and `i9`;
- finds no plate and no job, so it makes `i20` "Brask-7 fixture plate" (equipment) and `i21` "9-Quill" (production job);
- relates `i21` "cannot start until there is a new" `i20`, with `i21` depending on `i20`; and `i20` "cracked on" `i4`;
- lists the notes on `i4`, finds `n31`, and updates it to "The Harbuck lathe runs Brask-7 plates every Wednesday." Code keeps the Monday version and adds the note link `n32` "changes" `n31`.

It does not link the note to *problem* merely because it reports one. The prompt rules that out.

#### Step 4. Flag to oracles

**Which instances:** those made in this note and still live, plus any existing instance the note was linked to that has no oracle relationship at all (re-flagging, added in `signals-r7`).

Only the instance's **first** class is looked at:

| The first class carries | Then |
|---|---|
| Exactly one oracle | Code relates it as `likely`. No model call. |
| Several oracles | The decision model is asked about each of those. |
| No oracle | Code counts the resolved instances that share a class. If they all point to one oracle, code uses it. Otherwise the decision model is asked about **all** oracles. |

The decision model's question is whether data of this instance's *kind* is kept in that source. It sees the source's description, what one row of each table is, the instance's class, and how many earlier members were found where. The top oracle is used only if it scores **0.5** or more and leads the second by **0.2** or more. Otherwise no relationship is made, and the instance is tried again when a later note links to it.

So a class that deliberately has no source is still scored, and may gain a `likely` relationship.

*Replaced:* the first round related every oracle that passed a fixed threshold, on a question that did not ask about the kind. A majority rule on class evidence was replaced by "all must agree" in `signals-r4`.

*Example:* *equipment* and *production job* each carry one oracle, the production system. Both new instances are flagged `likely` there by code.

#### Step 5. The reply

The graph returns: the stored note; each instance linked, whether new or matched, with its classes, oracle relationships, stored views, "not found" marks, and the relationships stated in this note; the classes linked; note links; added memberships; relationships with classes; and the description, interfaces and conventions of every oracle named. It says nothing about what to write.

The text the caller actually reads (`renderReply`) leaves some of this out. Note links, added memberships, relationships with classes, note updates and replaced relationships are not shown.

#### Step 6. The caller acts on the sources

> **Owner:** "the workers should not write to data sources"

The caller has its own task. If the note states a change of fact that a source should hold, it makes exactly that change. It has the read and write calls of all the sources, up to 10 turns and 16,384 output tokens. The worker has no access to any source.

A write may name the instance it was for. Each successful write is recorded on that instance as a receipt. If none is named, it goes to the instance already resolved to that row, or is held until one is. A receipt never sets a key.

*Replaced:* in the first round a receipt could set the key. That tied instances to rows of the wrong kind, so `signals-r2` made receipts a record only.

#### Step 7. Optional hand-back

This is a switch (`--handback`). When on, the caller also has:

| Call | Arguments | Code checks |
|---|---|---|
| `graph_read_worked` | instance, read reference, key | The reference is of a real read that returned rows; the key is 1 to 60 characters with no braces; the instance is not already resolved to another row of that oracle; and if other members of its class are resolved, at least one is in the same table |
| `graph_not_found` | instance, oracle | The oracle exists; the instance is not already resolved there |
| `graph_settle` | note, instance | There is an unsettled same-name mark that includes that instance |

`graph_read_worked` is the only way a note-made instance becomes resolved. It stores the read as a view that worked, and can trigger a merge.

**In the final runs it was off.** So every instance the worker made stayed `likely` or unflagged, and only instances from exploration were resolved.

**After every note** code re-checks the whole graph (`check()`). A violation is recorded and printed; it does not stop the run.

### 4.5 Changing an existing note

There is no separate process. A note changes only when a newer note makes it out of date, through `graph_update_note` in step 3:

1. the worker finds the older note, from the instances concerned (`graph_list_notes`) or by words (`graph_search_notes`);
2. it supplies the whole new text with only the affected part changed;
3. code moves the old text to the note's history, stores the new text, records the change, and links the newer note to the older with the word "changes".

The older note's own links are not reconsidered. A relationship made out of date is changed with `graph_replace_relationship`. Who wrote the older note is not checked.

### 4.6 The connecting pass

> **Owner:** "Keep it"

**Starts it:** a person runs it on a finished graph. Nothing schedules it.

**Two forms:** one visit per note, in filing order (`note`); or a single agent over the whole graph (`one`). Only the per-note form added much.

**Context given.** Per note: the note, and everything within two connections of it, with each connection's words and every note's current text. Single agent: counts, class names, and the first line of every note.

| Call | Arguments | Notes |
|---|---|---|
| `search_instances`, `search_notes` | text | Up to 10 |
| `open` | instance, class or note | The node and its connections |
| `read_note` | note | Full text and connections |
| `connect` | a, b, how, notes | See below |

`connect` is refused when: an end is unknown; both ends are the same; both are classes; the two are already connected in either direction; the words are empty or over 80 characters; or no real note is named as its basis. Membership does not count as already connected.

The pass can only add. It cannot change or file a note, make or merge an instance, touch the classes, remove anything, or read the sources. Each addition is stored apart from the worker's relationships, marked as made by the pass, with the notes it rests on. A later visit sees what earlier visits added. There are no turn or output limits.

**The additions are read at retrieval only.** The note-taking code does not load them, so a worker would not see them.

*Example:* visiting `n32`, the pass finds an older note saying that plate stock is late. It adds `i20` "replacement waits on the plate stock in" that note, resting on both notes.

### 4.7 Class analysis

> **Owner:** "only meaningful in an existing environment"

> **Owner:** it needs "some kind of research from the data sources to ground structural decisions"

> **Owner:** "intended to coerce the graph to better generalize the organization not as an exploration tool"

**Where it is.** `recovery-4`, with its view from `tree-pass-2/build.mjs`. `connect-1` keeps only an older version of the direction text (`directed.mjs`). It was run on graphs from `discovery-3`, not on the final graphs.

**Starts it:** a person runs it on a finished graph.

**Context given:**

- the outline the classes grew from;
- each class with its instances, listed under their first class only;
- for each instance: the number of notes about it, its relationships to other instances, and marks such as "looked for and not found, and in two or more notes" and "its name contains another instance's name";
- groups of instances within a class that take part in different kinds of relationship;
- notes linked to a class with no instance, and the text of the notes behind the marks.

**Calls:** the read calls on the sources, nothing else.

**It may propose:** a new subclass; a split of a class; a merge of two classes; moving an instance; or splitting one instance that stands for two things. "No change" is an allowed answer.

**Code decides** only whether a proposal has a ground. One of these must hold, or it is refused:

| Ground | Code's test |
|---|---|
| Outline line | At least 8 letters or digits, found in the outline |
| Source finding | At least 10 characters, and the agent made at least one successful read |
| Notes | The agent names some, and code finds at least one work note about the instances concerned |

**Hands on:** a list of proposals for a person to read. **Nothing is applied by any code.**

*Replaced, in order:* analysis with no source access (`tree-pass`); a direction to derive classes only from the graph (`tree-pass-2`); then permission to propose a distinction found only in the sources (`recovery-3`); then a statement of what the class would change, in place of a required amount of evidence (`recovery-4`). A mark for instances sitting on a class that has subclasses was tried and dropped after `recovery-2`.

### 4.8 Retrieval

**Starts it:** a question.

**Which connections count.** All current ones: note to instance, note to class, relationships, note links and the pass's additions. Replaced relationships are left out. Membership and subclass connections are left out of the walk, and so are exploration notes.

**The neighbourhood.** Every search returns up to ten matches **and everything within two connections of the first five**: instances with names and classes, notes with their full current text, and the words on every connection among them.

| Call | Returns |
|---|---|
| `search_instances`, `search_notes` | Matches plus the neighbourhood |
| `open` | One instance, class or note with its connections; for a class, also its parents, description and number of members |
| `read_note` | A note's current text, a flag if it was changed, and its connections |
| `<oracle>_describe_entities`, `<oracle>_read_records` | Optional: the sources, read-only |

With the sources on, an instance also shows the source, table and key it stands for. The agent can then go from a note to a record and back.

*Replaced:* plain walking, then a neighbourhood call the agent chose to make. Returning the neighbourhood by default did about as well with far fewer calls.

**Limits:** no turn or output limit. One tool result is cut at 20,000 characters.

*Example.* "Why hasn't 9-Quill started?" matches `i21`. Within two connections come `n32`, the plate, the lathe, Osk and, through the pass's addition, the note about late stock. The updated `n31` comes through its link from `n32`, already saying Wednesday.

---

## 5. The rules code enforces

Files are in `connect-1/` unless another folder is named. "Round" is the round that introduced the rule as it now stands.

### 5.1 The table

| Check | Value | Where | Round |
|---|---|---|---|
| A class passes the descent | score 0.05 or more, subclasses only after the parent | `flow-run.mjs` `DESCENT`; `descent.mjs` `descend` | signals |
| Example instances shown | 1 a class, 10 in all | `graph.mjs` `examples` | signals-r6 |
| Instance search results | 30 gathered, 10 returned | `graph.mjs` `searchInstances` | signals-r5 |
| Instance list page | 20 | `graph.mjs` `listInstances` | signals-r5 |
| Worker reaches candidates only | links, new instances, updates; added classes and relationships with a class since discovery-7 | `graph.mjs` `link`, `newInstance`, `updateInstance`, `addClass`, `relate` | signals |
| New instance's name | 1 to 80 characters | `graph.mjs` `newInstance` | signals |
| No second instance with the same name in a shared class | ignoring case and spacing | `graph.mjs` `newInstance` | signals |
| Never a member of a class and of one above it | the upper class is dropped, or the instance moves down | `graph.mjs` `newInstance`, `addClass` | signals; move-down in discovery-7 |
| Instance description | cut at 300 characters | `graph.mjs` `updateInstance` | signals |
| Relationship words | 1 to 60 characters | `graph.mjs` `relate` | signals-r3 |
| No self-relationship; one per pair per note | instances only | `graph.mjs` `relate` | signals-r3 |
| No class-to-class relationship while filing | refused | `graph.mjs` `relate` | discovery-7 |
| Words on a class link | cut at 80 characters | `graph.mjs` `link` | discovery-8 |
| Note links go to earlier notes only | words of 1 to 60 characters, one per pair | `graph.mjs` `linkNote` | discovery-8 |
| Updated note text | 1 to 2,000 characters, must differ, old text kept | `graph.mjs` `updateNote` | retrieval-1 |
| A relationship is replaced once | refused after that | `graph.mjs` `replaceRelation` | retrieval-1 |
| Flag by the class's single oracle | exactly one | `flow-run.mjs` flagging step | discovery |
| Class evidence decides | all resolved members point to one oracle | `flag.mjs` `bothSettings` | signals-r4 |
| Score decides | top at 0.5 or more, leading by 0.2 or more | `d-jev.mjs` `relate` | signals-r2 |
| Several oracles on a class | only those are scored | `flow-run.mjs` flagging step | discovery-3 |
| Re-flag matched instances with no oracle | each time they are linked | `graph.mjs` `toReflag` | signals-r7 |
| Handed-back read must be real | by its reference | `graph.mjs` `readWorked` | signals-r2 |
| One row per oracle per instance | a second key is refused | `graph.mjs` `readWorked` | signals |
| Key check by class | the table must be one its classmates use | `graph.mjs` `readWorked` | signals-r7 |
| Same row means one instance | the later is merged into the earlier | `graph.mjs` `#resolve` | signals |
| Write receipts never set a key | recorded only | `graph.mjs` `postReceipt` | signals-r2 |
| A source call stays in its source | refused otherwise | `source.mjs` `oracleTools` | signals |
| Whole-graph check after each note | reported, not blocking | `graph.mjs` `check` | signals |
| Discovery: sources, parents, loops | invalid ones dropped | `phases.mjs` `treeOf` | discovery |
| Discovery: the outline sets populate | no line means no | `phases.mjs` `treeOf`; `prompts.mjs` `lineIn` | discovery-2 |
| Discovery: clue check | contradicted dropped, partial marked | `survey.mjs` `checkClue`, `cluesBlock` | discovery-4 |
| Exploration: leaf classes only | with populate and a source | `phases.mjs` `hasChild`, `jobs` | discovery-3 |
| Exploration: completeness | missing rows handed back once | `phases.mjs`; `prompts.mjs` `COMPLETENESS` | discovery-2 |
| Exploration: one instance per row | a second is refused | `graph.mjs` `exploreInstance` | discovery |
| Exploration note | 1 to 800 characters | `graph.mjs` `exploreNote` | discovery |
| Pass: connection | not already connected; words of 1 to 80; at least one note as basis; not two classes | `connect.mjs` `connect` | connect-1 |
| Analysis: ground | at least one passes | `../recovery-4/recovery.mjs` `groundOf` | discovery-3 |
| Neighbourhood | first 5 matches, 2 connections | `answer3.mjs` `hood` | retrieval-1 |
| Dead connection | 15 minutes with no data | `stream-client.mjs` `IDLE_MS` | recovery-2 |
| Tool result length | cut at 20,000 characters | `stream-client.mjs`; `driver/agent.mjs` | – |

Remaining turn and output limits:

| Agent | Turns | Output tokens |
|---|---|---|
| Worker, survey, structuring, merge, pass, analysis, answering (final settings) | none | none |
| Exploration, and discovery through `phases.mjs` | 20 and 30 | 32,768 |
| Caller | 10 | 16,384 |

### 5.2 Where code, comments and reports disagree

| Said | What the code does |
|---|---|
| The opening comment of `graph.mjs` says a call naming a class and one above it is rejected | Since `discovery-7` the upper class is dropped without an error |
| The discovery prompt in `connect-1` says an instance belongs to its deepest class only | The worker may give an instance several classes on different branches |
| `retrieval-1` reports the rule against linking a class already covered by an instance as removed | The code remains; `flow-run.mjs` turns it off with `classRule = false`. The `Graph` class on its own would apply it |
| The runner's opening line prints a worker limit of 12 turns | With `--nocap on` there is none |
| Replaced relationships are described as history, not current | True for opening an instance and for retrieval. The candidate hop and the example lines still use them |
| The reply is described as listing linked classes | A class link that carries words is printed as `[object Object]` in the caller's text; one without words prints correctly |
| The tool text of `graph_get_instance` mentions relationships to other instances | It also returns relationships with classes and notes |

---

## 6. The agents' instructions

### 6.1 Models

| Role | Model |
|---|---|
| Survey, structuring, merge, exploration, worker, caller, connecting pass, class analysis, answering | GLM 5.3 Flash |
| Class descent; oracle scoring | Jev, the decision model |
| Similar-meaning note search (arm C only) | all-minilm-l6-v2 embeddings |

### 6.2 Discovery

**Substance.** The framework and the six given classes; the outline; the sources; never shape a class after a table; map each class to a source with a read that lists every member; take the populate mark from the outline; answer in JSON.

Wording the tests showed mattered:

- "A class is a kind of thing in the organisation; a table is evidence for a class, not its definition."
- Added in `discovery-4`: "A class is for a kind of thing the organization has or does, never for a kind of record."
- Added in `discovery-4`, for kinds with no table: "A kind that the data names but no table holds is where the graph is needed most, because no source can say it. Such a class has no data source, and that is not a defect: its members will come from what people write." With it, kinds that no table holds became classes about twice as often.
- The earlier line "Anything you find in the data sources that the outline lacks is NOT a class: return it as a proposal" was the reason surveyed kinds never became classes.
- Merge: "A class that recurs across the five passes is a signal for it." and "Do not keep a class only because a table exists."

### 6.3 Exploration

**Substance.** Run the list read, make one instance per member, write one short note for each, state relationships a row gives. Key wording: "Cover every member the source holds; invent none; do not make two instances for one row." and "Say only what the row says." No invented rows were found.

### 6.4 Worker

**Substance**, in seven steps:

1. link what the note names that is already there;
2. search before making anything new; make only what has a name or number of its own;
3. link classes the note says something about as a kind;
4. if no class fits exactly, use the deepest one that is true, even a root;
5. state relationships;
6. link earlier notes this one bears on;
7. change what this note makes out of date.

Wording that mattered:

- "Before you make a new node, look for an existing one with graph_search_instances."
- "Do not link the section to a class only to say what type of note this is (a decision, an action, a problem, an event)." Without it, about half the class links only labelled the note.
- "Do not change a note that still holds."

**Tight and generous wording.** The seven steps exist in two versions. *Tight* is the code's default. *Generous* (`--wording generous`) reached more of the surrounding facts. It adds this before the steps:

> "Why connections matter: a later agent answers a question by starting at the nodes that answer it and walking outward over the connections; what it reaches is what it knows. So connect this note to everything it really bears on (the instances, the kinds and the earlier notes) and state the relationships it states or plainly implies. A missing connection costs more than an extra one, but things that have nothing to do with each other are not connected, and every connection says how in a few words."

It also makes three changes:

| Tight | Generous |
|---|---|
| "...not about one member; most notes need none." | "...not about one member." |
| "Sharing a mentioned thing is not enough by itself. Many notes relate to no earlier note." | removed |
| "State only what the note states; do not add what you merely expect to be true." | "State what the note states or plainly implies; do not add what you merely expect to be true." |

### 6.5 Caller

**Substance.** The note is already taken in; the reply is below. Keep the sources current: "make exactly that change and nothing more. Change nothing for a question, a request, a plan or an opinion, nothing a row already says, and nothing you only infer follows from the note." With hand-back on, one more paragraph describes the optional graph calls.

### 6.6 Connecting pass

**Substance.** Filing looks at one note at a time and misses connections across notes; add the missing ones. Key wording: "Connect things that bear on each other even when no single note says so, for instance through something they share, or because one constrains or affects the other. Do not connect things that have nothing to do with each other." and "Doing nothing is a fine outcome when nothing is missing."

### 6.7 Class analysis

**Substance.** Decide whether the classes need a change; research the sources to ground it; give a ground for each proposal; no change is respectable. A class may rest on a distinction found only in the sources, but not on one that is only the software's.

The last version replaced "A change needs evidence across several instances and several notes, not one odd case." with "A class earns its place when the graph can do something with it that it cannot do now." The agent must say which of these a new class improves:

| Term | The class improves it when |
|---|---|
| Placing | Members now on a parent or a wrong class would sit on their own kind |
| Flagging | Its members are held in a different source from the parent's other members |
| Relationships | Its members take part in relationships the others do not |
| Lasting | Its members will still be members later |

### 6.8 Answering

"Start from what the question names, open the nodes and follow their connections until you have what a fully aware colleague would say. Then answer in a few sentences with the facts. Where notes disagree or one note changes another, give what holds now and say so." With the sources: "The graph holds what people wrote and the shop's systems hold the records; you may use both."

---

## 7. What the tests measured

Every number comes from the round's report. Unless stated, a run is 68 notes with 82 expected links. The data is small and synthetic, and most arms were run twice, so small differences mean little. Two numbers separated by a comma are two runs.

### 7.1 Taking in notes

| Round | Question | Result | Decision |
|---|---|---|---|
| signals | Can notes be linked and flagged with oracles as their own kind of node? | Links 72, 71. Right oracle 30 of 44, 29 of 43. Offline, telling the scorer the class lifted 36 of 45 to 45 of 45 | Ask about the kind, with the class |
| signals-r2 | Do the new scoring and read references work? | Right oracle 45 of 45, 46 of 47. Receipts gave keys of the wrong kind 4 and 4 times | Receipts set no key |
| signals-r3 | Can workers request subclasses while filing? | From the roots, 16 and 14 classes admitted, unevenly. Links 71, 66 | Class changes leave note-taking |
| signals-r4 | Fixed classes; which evidence rule? | Links 71, 75. "All agree" exactly right 33 to 35, against 26 to 31 for majority | "All must agree" |
| signals-r5 | Can the pool leave the prompt? | Links 67 to 71. The first message stayed about 5,000 to 7,000 characters, where it had grown to 14,700. The guard stopped 0 duplicates | Pool behind calls; no guard |
| signals-r6 | Does it hold with 410 seeded instances? | Links 67, 71. The right instance was always in the first 10. The full list cost about 3 times the tokens for 74, 69 | Plain name order |
| signals-r7 | Closing run: re-flagging, key check, same-name marks | Links 61, 70; seeded with marks 77, 73, without 67, 65. All 17 settled marks were right. The key check wrongly refused 13 in one run | Kept, with hand-back |
| discovery-7 | May the worker link to classes? | First 66, 69; with move-down 71, 72; with no limits 76, 76. The lost links came from the output limit | No limits; labels ruled out |
| discovery-8 | Can notes link to earlier notes? | Links 76, 74. Found 12 and 11 of 13 strong pairs | Kept |

### 7.2 Discovery and exploration

| Round | Question | Result | Decision |
|---|---|---|---|
| discovery | Can an agent build the classes with no outline? | Two of three passes marked populate correctly; one marked everything. No invented rows | A person's outline decides |
| discovery-2 | With a full outline? | Two of three passes usable, and both covered every line with the right source. Links by key or name 71 to 76 | Outline kept; list read added |
| discovery-3 | With thin outlines? | Links 67 to 74, against 72 and 76. Missing kinds mostly landed on a class above, not a wrong one | Thin outlines are workable |
| discovery-4 | Does a clue survey find low-count kinds? | 104 clues, 94 verified, 0 contradicted. They became classes only once the prompt allowed it; no-table kinds then filled 9 of 25 places, against 4 | Clue-backed classes; classes with no source |
| discovery-5 | Does merging five passes give a stable tree? | 18 classes in all five merges, with all four no-table kinds each time. Links 73, 72. No wrong flags | This tree was used from here on |
| discovery-6 | Does one plain agent do as well? | 15 to 22 classes. Links 73, 73. About $0.02 a tree. None of the four no-table kinds | Left open (section 10) |

### 7.3 Class analysis

| Round | Question | Result | Decision |
|---|---|---|---|
| tree-signals | Which signs show that a class needs splitting? | Tables showed all 10, with 2 false alarms, but that test was circular. Relationship groups showed 9 of 10, with 8 false alarms | Show signs to an agent |
| tree-pass | What should the agent see? | Proposals per pass 0.9 without the sources, 1.7 with them; harmful ones 1, 1 and 0 against 3 | Research allowed, but needs direction |
| tree-pass-2 | Does a direction stop table-shaped classes? | 6 table-shaped before, 1 after. Proposals did not recur from pass to pass | Direction kept |
| recovery-2 | Do limits cause the empty answers? | 22 of 24 usable without limits, against 8 of 12 | No limits; keep the reasoning between turns |
| recovery-3 | May analysis propose what only the sources show? | A split of companies by role appeared in 4 of 5 passes, against 1 of 6. No record-shaped class | Allowed |
| recovery-4 | Should a class state what it would change? | Agreement between passes did not improve. Harmful proposals rose from 2 to 4 on one graph and stayed at 0 on the other | Tested; not settled |

### 7.4 Retrieval and the connecting pass

These used 83 notes: the 68 plus 15 written to test updating.

**`retrieval-1`: is a well-linked graph better to answer from?** Arms: A tight wording, B generous, C generous with embeddings.

| | A | B | C |
|---|---|---|---|
| Links, of 82 | 74, 76 | 75, 75 | 73, 75 |
| Share of wider facts reached within 2 connections | 0.75, 0.74 | 0.87, 0.86 | 0.93, 0.85 |
| Notes that should change: found, of 11 | 9, 9 | 9, 9 | 8, 10 |
| Notes that should change: changed correctly | 7, 8 | 7, 5 | 5, 6 |

Of 150 extra connections in B that were read by hand, 131 were real, 17 weak and 2 meaningless. The old version of a note was always kept. In every run one note that still held was also changed.

On 18 open questions with 127 facts, 74 of them wider context, averaged over the six graphs:

| Way of reading | Facts | Wider facts | Read calls (median) | Input tokens (median) |
|---|--:|--:|--:|--:|
| Walking | 82.8 | 33.2 | 16 | 10,700 |
| Neighbourhood when asked | 86.0 | 36.5 | 15 | 11,500 |
| Neighbourhood by default | 86.5 | 36.0 | 6 | 14,000 |
| By default, plus the sources | 92.0 | 40.8 | 12.5 | 59,100 |

On tight graphs most missed facts were not connected. On generous graphs the largest group had been shown and was left out as not relevant. No answer gave an out-of-date fact as current.

**`connect-1`: does a separate connecting pass help?**

| | Tight graph (A-1) | Generous graph (B-1) |
|---|---|---|
| Connections added, per note / one agent | 94 / 9 | 84 / 4 |
| Wider facts within 2 connections, of 74 | 24 to 28 | 34 to 36 |
| Wider facts within 3 connections | 32 to 36 | 43 to 48 |
| Wider facts answered, by default | 31 to 33 | 36 to 41 |
| Wider facts answered, plus the sources | 43 to 36 | 40 to 50 |
| Median neighbourhood, in nodes | 9 to 12 | 11 to 14 |

The before-and-after rows are for the per-note form. Of 141 of its connections read by hand, 114 were real, 23 weak and 4 meaningless. It cost about $0.25 a graph, against about $0.02 for the single agent. None of the 8 facts that no earlier run had reached became reachable within six connections, except one that already was.

---

## 8. Test devices that are not part of the design

Do not build these. They exist to measure the harness.

| Device | Why it exists |
|---|---|
| An instance for every source row, made before the first note (`seedRows`) | To test search in a crowded graph |
| Invented extra rows and the enlarged source | The same |
| The hand-made class tree in `model/classes.json` beyond the six given classes | A yardstick and an early test arm |
| The six-classes-only arm | To see how note-taking copes without subclasses |
| The whole candidate list in the prompt | A comparison arm |
| Ranking search results with the decision model | A comparison arm |
| The close-name guard; the majority evidence rule | Tried and dropped |
| Subclass requests during note-taking | Tried and dropped; the code remains |
| The pruning agent and pruning rule | Listed as candidates only; never applied, and not called |
| The odd-one-out mark; the mark for instances sitting on a parent class | Tried in analysis and dropped |
| The stay-at-parent switch | A comparison arm, off in the final runs |
| Dumping and comparing the source after each note; re-running stored views at the end | Scoring |
| Answer keys, hand rulings, name lists and expected links | Scoring |
| The 15 update notes, the questions and the fact lists | Scoring |
| One database presented as three sources | A stand-in for three real systems |
| The limit of the pass to two named graphs; at most three tree files | Test set-up |

---

## 9. What the harness does not cover

| Topic | State |
|---|---|
| Positions, audiences, access control | **None.** A note stores its writer. Nothing records or checks who may see it. No agent's view is limited by who it acts for. |
| Database persistence | **None.** The graph lives in memory and is written to a JSON file. |
| Concurrent workers | **None.** Notes are taken one at a time. Only exploration and read-only agents run in parallel. |
| Approval | **None.** Worker and pass changes take effect at once. Class analysis proposals are never applied. |
| Updates from the sources over time | **None.** Exploration runs once. A new, changed or deleted row is not noticed. |
| Deletion and undo | **None** for notes, instances, relationships or classes. A note's old text is kept, but no call restores it. |
| Splitting a wrongly merged instance | **None.** Analysis can propose it. Nothing carries it out. |
| Changing classes after discovery | **None.** No add, rename, merge or retire. |
| Acting on discovery's proposals | **None.** |
| Checking a key against its source | **None.** The graph trusts the key handed back, apart from the checks in section 4.4. |
| Scheduling | **None.** Discovery, exploration, the pass and analysis are started by hand. |
| Note-taking after a connecting pass | **Not covered.** The note-taking code does not load the pass's additions. |
| Who the caller is, and whose note may be changed | **Not checked.** |
| Long notes, attachments | Not tested. A note is stored whole; the test notes were short. |
| Real data and scale | Not tested. Twelve small tables, 68 to 83 notes. |

---

## 10. Open points

1. **Which form of discovery.** The merged five-pass form keeps kinds that no table holds. The single plain agent is much cheaper, avoids one mixed class, and gave equal links, but found none of those kinds. No round combined the two.
2. **Mixed classes survive merging.** A class that gathers customer orders and purchases appears in every merged tree. Merging does not remove what all passes share.
3. **Tight or generous.** Generous reached more, at a higher cost per note, and gained more from the pass. Tight is still the code's default.
4. **Embeddings.** One of the two runs was the best of all; the other was no better than without. Not settled.
5. **Hand-back on or off.** In `discovery-2`, by key, links were higher with it on (74 and 71 against 67 and 64). By key or name they were not (74 and 71 against 76 and 72). The final runs left it off, so instances made from notes never gain a key and duplicates of one row are not merged.
6. **The key check.** It prevents ties to the wrong kind of row, but in one run it wrongly refused 13 good ones.
7. **Same-name marks.** They worked in `signals-r7` but exist only with hand-back on.
8. **Updating changes a little too much.** One still-valid note was changed in every `retrieval-1` run.
9. **The pass on tight graphs.** Reach improved, but answers with the sources got worse (43 to 36). The report puts this down to the answering agent, on single runs.
10. **When to run the pass, and how often.** Not tested. Nor was a second pass, or a pass followed by more notes.
11. **Facts between clusters.** The pass works within two connections of a note and did not bridge distant clusters.
12. **Shown but not used.** On generous graphs the main loss is the answering agent leaving out context it was given. No change to its instructions was tested.
13. **What justifies a new class.** The value statement did not make passes agree more than the evidence bar, and the code checks on its claims were weak.
14. **Class analysis on the final graphs.** Not done. It ran on earlier graphs without class links, note links or several memberships, and its view does not show those.
15. **Instances with several classes.** Flagging and the analysis view use only the first class.

---

## 11. Where to find it

All in `graph-rag/eval/connect-1/` unless another folder is named.

| Concept | File | Function or name |
|---|---|---|
| Outline texts | `outline-full.md`, `outline-half.md`, `outline-bare.md` | – |
| Outline line matching | `prompts.mjs` | `lineIn`, `LINES_OF` |
| Six given classes | `model/classes.json`, `prompts.mjs` | `RULED` |
| Oracles | `model/oracles.json` | – |
| Discovery, outline-only form | `prompts.mjs`, `phases.mjs` | `discoverySystem`, `--discover` |
| Clue survey and check | `survey.mjs` | `surveySystem`, `checkClue`, `cluesBlock` |
| Clue-backed structuring | `../discovery-4/disc4c.mjs`, `disc4d.mjs` | `STEP4_C`, `D1_ADD` |
| Merge of five passes | `../discovery-5/merge.mjs` | `MERGE_SYSTEM` |
| One plain agent | `../discovery-6/one.mjs`, `prompt-one.md` | `PROMPT` |
| Tree built from an answer | `phases.mjs` | `treeOf` |
| Exploration | `phases.mjs`, `prompts.mjs` | `--explore`, `EXPLORE_SYSTEM`, `COMPLETENESS` |
| Exploration's writes | `graph.mjs` | `exploreInstance`, `exploreNote`, `exploreRelate`, `loadPrebuilt` |
| Order of note-taking | `flow-run.mjs` | main loop |
| Class descent | `descent.mjs` | `descend`, `classText`, `jevScorer` |
| Candidate pool | `graph.mjs` | `candidates`, `pool`, `examples` |
| Name matching | `match.mjs` | `nameMatch`, `bestMatch`, `compareMatch` |
| Worker prompt, tight and generous | `agents.mjs` | `WORKER_SYSTEM`, `WORKER_SYSTEM_GENEROUS`, `CONNECTIONS` |
| Worker calls | `agents.mjs` | `workerTools` |
| Linking, new instances, classes | `graph.mjs` | `link`, `newInstance`, `addClass`, `updateInstance` |
| Relationships and replacing | `graph.mjs` | `relate`, `replaceRelation` |
| Note links and updates | `graph.mjs` | `linkNote`, `updateNote`, `listNotes`, `searchNotes` |
| Same-name marks | `graph.mjs` | `link`, `settle` |
| Flagging | `flow-run.mjs`, `flag.mjs`, `d-jev.mjs` | flagging step, `bothSettings`, `question`, `relate` |
| Class evidence, re-flagging | `graph.mjs` | `classEvidence`, `toReflag`, `applyRelationships` |
| Reply | `graph.mjs`, `agents.mjs` | `reply`, `renderReply` |
| Caller | `agents.mjs` | `callerSystem`, `callerSystemNoGraph`, `callerGraphTools` |
| Source access, read references, receipts | `source.mjs` | `oracleTools` |
| Hand-back, merging, receipts | `graph.mjs` | `readWorked`, `#resolve`, `notFound`, `postReceipt` |
| Whole-graph check | `graph.mjs` | `check` |
| Connecting pass | `connect.mjs` | `PASS_SYSTEM`, `connect` |
| Connections as read later | `conn.mjs` | `load`, `adjacency`, `walk` |
| Answering | `answer-system.mjs`, `answer3.mjs` | `ANSWER_SYSTEM`, `hood` |
| Earlier answering forms | `answer.mjs`, `answer2.mjs` | – |
| Agent loop without limits | `stream-client.mjs`, `worker-client.mjs` | `runAgentUncapped`, `workerStreamClient` |
| Class analysis, last form | `../recovery-4/arms4.mjs`, `recovery4.mjs` | `systemValue`, `viewFor` |
| Class analysis: view, base prompt | `../tree-pass-2/build.mjs` | `view`, `SYSTEM` |
| Class analysis: ground rule | `../recovery-4/recovery.mjs` | `groundOf` |
| Class analysis: direction | `../recovery-4/arms3.mjs` | `DIRECTION_A` |
