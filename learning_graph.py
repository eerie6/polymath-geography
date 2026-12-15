"""Compile independently authored pathways into one graph. IDs also key student saves."""
from pathlib import Path
import json
import re


def _unique(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f'Duplicate key {key}')
        result[key] = value
    return result


def compile_graph(catalog, folder):
    concepts, modules, edges, notes = {}, {}, {}, {}
    for source in sorted(Path(folder).glob('*.json')):
        data = json.loads(source.read_text(encoding='utf-8'), object_pairs_hook=_unique)
        slug = data['id']
        if slug in modules or not re.fullmatch('[a-z0-9-]+', slug):
            raise ValueError(f'{source}: duplicate or invalid module ID {slug}')
        if not data['title'].strip() or not data['links']:
            raise ValueError(f'{source}: expected a title and links')
        modules[slug] = data['title']
        for uid, card in data.get('concepts', {}).items():
            if uid in concepts or not re.fullmatch('link:[a-z0-9-]+', uid):
                raise ValueError(f'{source}: duplicate or invalid concept {uid}')
            if card['study'] not in catalog or not card['text'].strip() or not card['name'].strip():
                raise ValueError(f'{source}: missing reading or profile for {uid}')
            if not isinstance(card.setdefault('requires', []), list):
                raise ValueError(f'{source}: invalid prerequisites for {uid}')
            concepts[uid] = card
        for start, targets in data['links'].items():
            if not isinstance(targets, list) or not targets:
                raise ValueError(f'{source}: expected at least one target for {start}')
            for end in targets:
                if start == end:
                    raise ValueError(f'{source}: self link {start}')
                edges.setdefault((start, end), set()).add(slug)
        for uid, text in data.get('notes', {}).items():
            notes.setdefault(uid, {})[slug] = text

    # A connection can cross files in either direction. Only prerequisites must be acyclic.
    used = {uid for edge in edges for uid in edge}
    unknown = (used | set(notes)) - catalog.keys() - concepts.keys()
    if unknown or concepts.keys() - used:
        raise ValueError(f'Unknown or unconnected topics: {unknown | (concepts.keys() - used)}')
    done = set(catalog)

    def validate(uid, stack):
        if uid in done:
            return
        if uid not in concepts or uid in stack:
            raise ValueError(f'Unknown or circular prerequisite: {uid}')
        for parent in concepts[uid]['requires']:
            validate(parent, stack | {uid})
        done.add(uid)

    for uid in concepts:
        validate(uid, set())
    return dict(nodes=concepts, modules=modules, notes=notes,
                links=[[a, b, sorted(s)] for (a, b), s in edges.items()])


def write_graph(catalog, root, dest):
    graph = compile_graph(catalog, root/'pathways')
    from systems.build import extend
    extend(catalog, graph, json.loads((root/"Geography Study Kit/countries.json").read_text(encoding="utf8")))
    text = json.dumps(graph, ensure_ascii=False, indent=2)
    (dest/'paths.js').write_text('// Generated from pathways/*.json by learning_graph.py\n'
                                 f'window.treePaths = {text};\n', encoding='utf8')
