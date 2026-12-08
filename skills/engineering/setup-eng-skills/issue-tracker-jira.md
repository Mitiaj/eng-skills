# Issue tracker: Jira

Specs and tickets for this repo live in Jira: site `<site>`, project keys `<KEY>`, board <board link>. Do every operation through the `twg` skill. If `command -v twg` prints nothing, stop and tell the user to run `/setup-eng-skills`. The user runs `twg setup` and `twg login`.

## Operations

- **Ticket reference**: `<KEY>-<number>`, in branch names, commit messages and MR descriptions.
- **Fetch a ticket**: read the issue, its comments, its parent epic's description and its linked Confluence pages.
- **Start work**: if the ticket is in "To Do" with no assignee, assign it to the user and move it to "In Progress". Leave a ticket in any other state as it is.
- **Publish a spec**: create an epic. The spec is its description. Jira shows a Mermaid block as raw code unless the site has a Mermaid app, so use text sketches.
- **Publish tickets**: create one issue per ticket as a child of the epic, blockers first, with the issue type the board uses. Set each blocking edge as a native "blocks" link.
- **Read the task graph**: the epic's child issues and the "blocks" links between them. A ticket can start when every ticket that blocks it has the status Done.
- **Link in an MR**: `Jira: [<KEY>-<n>](https://<site>/browse/<KEY>-<n>)`.
- **Finish**: leave the final state to the user. Merging the MR finishes the work.
