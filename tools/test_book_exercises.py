"""Run with python tools/test_book_exercises.py (Python 3 and Node.js)."""
import contextlib
import html
import io
import json
from pathlib import Path
import re
import subprocess
import unittest

ROOT = Path(__file__).resolve().parents[1]
SOLUTIONS = {
    "django": "def inbox(notes,user_id):\n    return sorted([n[\"id\"] for n in notes if user_id is not None and n[\"owner_id\"]==user_id and not n[\"archived\"]],reverse=True)",
    "fastapi": "def page(rows,offset,limit):\n    if type(offset)!=int or type(limit)!=int or offset<0 or not 1<=limit<=20: raise ValueError\n    ids=[r[\"id\"] for r in rows if r[\"published\"]]\n    return {\"ids\":ids[offset:offset+limit],\"total\":len(ids)}",
    "architecture": "def place_order(uow,order):\n    try:\n        uow.add(order)\n        uow.reserve(order)\n        uow.commit()\n    except Exception:\n        uow.rollback()\n        raise\n    return True"
}


class BookExercises(unittest.TestCase):
    def test_examples(self):
        for book in SOLUTIONS:
            editions = []
            for directory in ("docs", "docs_en"):
                source = (ROOT / directory / f"{book}-practice.md").read_text(encoding="utf8")
                route = (ROOT / directory / f"knowledge-map-{book}.md").read_text(encoding="utf8")
                exercises = re.findall(r'<section id="task-(\d+)">(.*?)</section>', source, re.S)
                self.assertEqual(len(exercises), 8)
                snippets = []
                for number, body in exercises:
                    with self.subTest(book=book, directory=directory, task=number):
                        self.assertIn(f'/{book}-practice/#task-{number}"', route)
                        key = re.search(r'data-exercise="([^"]+)"', body)[1]
                        self.assertIn(f'data-id="{key}"', route)
                        code, before, after = [html.unescape(s) for s in re.findall(
                            r'<code(?: class="language-python")?>(.*?)</code>', body, re.S)]
                        snippets.append((key, code, before, after))
                        with self.assertRaises((AssertionError, KeyError)):
                            exec(code, {})
                        with contextlib.redirect_stdout(io.StringIO()) as output:
                            exec(code.replace(before, after, 1), {})
                        self.assertEqual(output.getvalue().strip(), "OK")
                editions.append(snippets)
            self.assertEqual(*editions)

    def test_exam_programs(self):
        for book, solution in SOLUTIONS.items():
            js = f"""
            import {{program}} from './docs/javascripts/{book}-exam.js';
            import fs from 'node:fs';
            const starter = fs.readFileSync('./docs/javascripts/{book}-exam.js','utf8').split('starter: `')[1].split('`')[0];
            const solution = {json.dumps(solution)};
            console.log(JSON.stringify([program(starter,true),program(solution,false),program(solution,true)]));
            """
            programs = json.loads(subprocess.check_output(
                ["node", "--input-type=module", "-e", js], cwd=ROOT, text=True))
            for i, program in enumerate(programs):
                with self.subTest(book=book, mode=i):
                    scope = {}
                    setup, result = program.strip().rsplit("\n", 1)
                    exec(setup, scope)
                    output = eval(result, scope)
                    self.assertLess(len(output), 12000)
                    checks = json.loads(output)
                    self.assertEqual(len(checks) == 3, i == 1)
                    self.assertEqual(all(status == "ok" for _, status in checks), i != 0)


if __name__ == "__main__":
    unittest.main()
