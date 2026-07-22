#!/usr/bin/env python3
"""
CarbonForge Check Runner
CLI tool to run regex checks locally or in CI.
"""

import argparse
import json
import sys
from pathlib import Path

from check_engine import CheckEngine


def main():
    parser = argparse.ArgumentParser(description="Run CarbonForge lesson checks")
    parser.add_argument("--lesson", type=str, help="Specific chapter to check (e.g., chapter-01-carbon-factory)")
    parser.add_argument("--step", type=str, help="Specific step to check (e.g., step-01)")
    parser.add_argument("--all", action="store_true", help="Run all checks")
    parser.add_argument("--lessons-dir", type=str, default="lessons", help="Path to lessons directory")
    args = parser.parse_args()

    engine = CheckEngine(lessons_dir=args.lessons_dir)

    if args.all:
        results = engine.check_all()
    elif args.lesson and args.step:
        result = engine.check_lesson_step(args.lesson, args.step)
        results = [result]
    else:
        print("Usage: python run_checks.py --all  OR  --lesson <chapter> --step <step>")
        sys.exit(1)

    # Save results
    results_path = Path("checker/results.json")
    results_path.parent.mkdir(parents=True, exist_ok=True)
    with open(results_path, "w") as f:
        json.dump(results, f, indent=2)

    # Print summary
    all_passed = engine.print_summary()

    if not all_passed:
        sys.exit(1)
    sys.exit(0)


if __name__ == "__main__":
    main()
