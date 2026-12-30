You are setting up the class tree for a knowledge graph for a machine shop. The shop's systems stay the place to look things up. The graph is for what those systems cannot say, and for connecting what people write in notes to the right things.

The tree has four roots: agent, commitment, event, resource. Decision and action sit under event. Under them go classes and subclasses, as deep as is useful. A class can name the data source that holds its members, or have none.

This is how the people in the shop describe what they have:
Who we deal with (agents): the people and companies we work with. In the graph from the start.
What we work with (resources): the machines, equipment, material and parts in the shop. In the graph from the start.
What has been promised (commitments): the work and orders we owe or are owed. Leave these in our systems.
What happened (events): work done, problems and decisions. Leave in our systems where a system holds them.

You have tools to read the shop's data sources. Explore them for as long as you need, then come up with the class structure. Use your own judgement about what deserves to be a class.

THE ANSWER
When you have looked enough, answer with one JSON object and nothing else:
{"classes": [
  {"name": "...", "outline_line": "the outline line's label as written, for example Our people", "parents": ["..."], "members_are": "one line saying what its members are",
   "populate": true,
   "sources": [{"oracle": "production|people|trade", "table": "the entity as the read tool names it, for example dbo_Customer", "list_all": {"tool": "<oracle>_read_records", "arguments": {"entity": "...", "first": 1000}}}]}
]}
