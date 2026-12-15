# Adding a pathway

Each JSON file describes a set of links in the same network. Add a new file to extend an existing topic. For instance, `hydration.json` adds Water conservation as the fifth learning link on Feedback Loops. The other pathways stay unchanged.

To link existing profiles, use the IDs in `docs/connections/catalog.js`. This example reuses two links from the Japan pathway. It would add a second title to each link.

```json
{
  "id": "vision",
  "title": "Following a visual signal",
  "links": {
    "body:eyes": ["body:optic-nerves"],
    "body:optic-nerves": ["body:brain"]
  }
}
```

- Use a unique lowercase slug for the pathway. Its title appears under the connected topics.
- Give each source any number of destinations. Students can follow a link in either direction. Suggestions favor the listed direction. Multiple pathways can share a link and the tree will show both titles.
- Reuse the same topic ID across files. IDs also identify saved progress. Keep them stable when editing the displayed text.
- Add optional `notes` keyed by topic ID to explain why a profile matters here.
- For a new reading, define a unique `link:` ID in `concepts` and reference it in `links`. Include a `name`, plain `text`, and the exact `study` profile ID in Geography, Anatomy or Reasoning. The profile will display the text and a separate Mark studied button.
- Use `requires` for genuine prerequisites. Students must complete all IDs in this list before studying the reading. Omit the list to allow immediate study. Cross-file links and cycles in suggested routes are supported. Prerequisite cycles fail the build.

Run `python3 build_site.py` from the repository root to refresh the catalog and pathway data. Run `python3 -m unittest test_learning_graph` to check the compiler. Serve `docs` over HTTP, open `connections/tree.html`, search for the source and confirm the destination appears under Learning links. Check that the destination opens the intended profile.
