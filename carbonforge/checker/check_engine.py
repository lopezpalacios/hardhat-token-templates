"""
CarbonForge Check Engine
Validates student code using regex patterns instead of Solidity compilation.
"""

import json
import re
import os
from pathlib import Path
from typing import List, Dict, Any, Tuple


class CheckEngine:
    def __init__(self, lessons_dir: str = "lessons"):
        self.lessons_dir = Path(lessons_dir)
        self.results = []

    def load_check_config(self, check_path: Path) -> Dict[str, Any]:
        with open(check_path, "r") as f:
            return json.load(f)

    def validate_code(self, code: str, config: Dict[str, Any]) -> Tuple[bool, List[str]]:
        errors = []
        passed = True

        # Check minimum lines
        min_lines = config.get("min_lines", 0)
        if len(code.strip().split("\n")) < min_lines:
            errors.append(f"Code too short. Minimum {min_lines} lines required.")
            passed = False

        # Must-match patterns
        for pattern in config.get("must_match", []):
            if not re.search(pattern, code, re.MULTILINE):
                hint = config.get("hint", f"Missing pattern: {pattern}")
                errors.append(f"FAIL: {hint}")
                passed = False

        # Must-not-match patterns
        for pattern in config.get("must_not_match", []):
            if re.search(pattern, code, re.MULTILINE):
                hint = config.get("forbidden_hint", f"Forbidden pattern found: {pattern}")
                errors.append(f"FAIL: {hint}")
                passed = False

        # Optional: check for specific function signatures
        for func_sig in config.get("required_functions", []):
            func_pattern = r"function\s+" + re.escape(func_sig)
            if not re.search(func_pattern, code):
                errors.append(f"FAIL: Required function '{func_sig}' not found.")
                passed = False

        return passed, errors

    def check_lesson_step(self, chapter: str, step: str) -> Dict[str, Any]:
        chapter_dir = self.lessons_dir / chapter
        sol_path = chapter_dir / f"{step}.sol"
        check_path = chapter_dir / f"{step}.check.json"

        if not sol_path.exists():
            return {"chapter": chapter, "step": step, "status": "MISSING", "errors": ["No .sol file found"]}
        if not check_path.exists():
            return {"chapter": chapter, "step": step, "status": "MISSING", "errors": ["No .check.json found"]}

        with open(sol_path, "r") as f:
            code = f.read()

        config = self.load_check_config(check_path)
        passed, errors = self.validate_code(code, config)

        result = {
            "chapter": chapter,
            "step": step,
            "status": "PASS" if passed else "FAIL",
            "errors": errors,
            "checks_run": len(config.get("must_match", [])) + len(config.get("must_not_match", [])),
        }
        self.results.append(result)
        return result

    def check_all(self) -> List[Dict[str, Any]]:
        for chapter_dir in sorted(self.lessons_dir.iterdir()):
            if not chapter_dir.is_dir():
                continue
            chapter = chapter_dir.name
            # Find all step files
            for sol_file in sorted(chapter_dir.glob("step-*.sol")):
                step = sol_file.stem
                self.check_lesson_step(chapter, step)
        return self.results

    def print_summary(self):
        total = len(self.results)
        passed = sum(1 for r in self.results if r["status"] == "PASS")
        failed = total - passed

        print("\n" + "=" * 60)
        print(f"CARBONFORGE CHECK SUMMARY")
        print("=" * 60)
        print(f"Total checks: {total}")
        print(f"Passed: {passed} ✅")
        print(f"Failed: {failed} ❌")
        print("=" * 60)

        for r in self.results:
            icon = "✅" if r["status"] == "PASS" else "❌"
            print(f"{icon} {r['chapter']}/{r['step']}: {r['status']}")
            for err in r["errors"]:
                print(f"   → {err}")

        return passed == total
