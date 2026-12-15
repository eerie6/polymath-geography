"""Regression tests for extending the tree without renumbering saved topics."""
from pathlib import Path
import json
import shutil
import tempfile
import unittest

from learning_graph import compile_graph


ROOT = Path(__file__).resolve().parent


class GraphTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.folder = Path(temp.name)
        script = (ROOT/'docs/connections/catalog.js').read_text(encoding='utf8')
        self.catalog = json.loads(script.split('=', 1)[1].strip().removesuffix(';'))

    def write(self, slug, links, **extras):
        data = dict(id=slug, title=slug, links=links, **extras)
        (self.folder/f'{slug}.json').write_text(json.dumps(data), encoding='utf8')

    def build(self):
        return compile_graph(self.catalog, self.folder)

    def test_new_pathway_extends_an_existing_branch(self):
        # Start with the two original routes. Later files can already refer
        # to the new reading, so omitting its file from the full site is invalid.
        for filename in ('nepal.json', 'heat.json'):
            shutil.copy(ROOT/'pathways'/filename, self.folder)
        before = self.build()
        shutil.copy(ROOT/'pathways/hydration.json', self.folder)
        after = self.build()

        def neighbors(graph):
            key = 'mind:feedback-loops'
            return {b if a == key else a for a, b, _ in graph['links'] if key in (a, b)}

        self.assertEqual(len(neighbors(before)), 4)
        self.assertEqual(neighbors(after), neighbors(before) | {'link:water-conservation'})
        self.assertEqual(before['nodes'], {k: after['nodes'][k] for k in before['nodes']})
        self.assertEqual(after['nodes']['link:water-conservation']['study'], 'body:left-kidney')

    def test_unbounded_links_and_duplicate_paths(self):
        targets = [key for key in self.catalog if key.startswith('geo:')][:20]
        self.write('one', {'body:eyes': targets})
        self.write('two', {'body:eyes': targets[:1]})
        graph = self.build()
        self.assertEqual(len(graph['links']), len(targets))
        self.assertEqual(graph['links'][0][2], ['one', 'two'])

    def test_prerequisites_across_files(self):
        def reading(req):
            return dict(name='Example', study='geo:NPL', text='Sample', requires=[req])

        self.write('first', {'link:a': ['link:b']}, concepts={'link:a': reading('link:b')})
        self.write('second', {'link:b': ['link:a']}, concepts={'link:b': reading('geo:NPL')})
        self.assertEqual(len(self.build()['nodes']), 2)
        self.write('second', {'link:b': ['link:a']}, concepts={'link:b': reading('link:a')})
        with self.assertRaisesRegex(ValueError, 'circular'):
            self.build()

    def test_bad_identifiers(self):
        self.write('one', {'geo:NPL': ['body:unknown']})
        with self.assertRaisesRegex(ValueError, 'Unknown'):
            self.build()
        self.write('one', {'geo:NPL': ['link:a']},
                   concepts={'link:a': dict(name='A', study='body:unknown', text='Sample')})
        with self.assertRaisesRegex(ValueError, 'profile'):
            self.build()
        (self.folder/'one.json').write_text('{"id":"one","id":"two"}', encoding='utf8')
        with self.assertRaisesRegex(ValueError, 'Duplicate'):
            self.build()
