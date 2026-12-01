#!/usr/bin/env python3

"""
ARTIFICIAL-CRAFT // REPO GUARDIAN & TREE MANIFEST GENERATOR

- Auto-generates TREE.txt (Sổ hộ khẩu dự án)
- Enforces strict Root Whitelist during pre-commit
"""

import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path


ALLOWED_ROOT_DIRS = {
    ".git",
    ".github",
    ".husky",
    ".wrangler",
    "assets",
    "dist",
    "docs",
    "drafts",
    "public",
    "scripts",
    "site-configs",
    "src",
    "node_modules",
}

ALLOWED_ROOT_FILES = {
    ".gitignore",
    ".prettierrc",
    ".prettierignore",
    ".eslintrc",
    "AGENT.md",
    "AGENT_FLIPBOOK_SPEC.md",
    "ARCHITECTURE_HANDOVER.md",
    "DESIGN.md",
    "eslint.config.js",
    "index.html",
    "motion-rules.json",
    "package.json",
    "package-lock.json",
    "postcss.config.js",
    "README.md",
    "STATE.json",
    "tailwind.config.js",
    "TREE.txt",
    "tsconfig.app.json",
    "tsconfig.json",
    "tsconfig.node.json",
    "ui_ux_design_system_protocol.md",
    "vite.config.ts",
    "wrangler.json",
}

IGNORED_TREE_ITEMS = {
    ".git",
    "node_modules",
    "dist",
    ".DS_Store",
    "__pycache__",
    ".cache",
}

REPO_ROOT = Path(__file__).resolve().parent.parent


def get_staged_files():
    """Read files that are currently staged for commit."""
    try:
        result = subprocess.run(
            ["git", "diff", "--cached", "--name-only", "--diff-filter=ACMRD", "-z"],
            cwd=REPO_ROOT,
            capture_output=True,
            check=True,
        )
        return [
            path.decode("utf-8", errors="surrogateescape")
            for path in result.stdout.split(b"\0")
            if path
        ]
    except (OSError, subprocess.CalledProcessError) as exc:
        print(f"⚠️ Không thể đọc git diff: {exc}")
        return []


def verify_staged_whitelist():
    """Reject staged files outside the approved root whitelist."""
    violations = []

    for file_path in get_staged_files():
        parts = Path(file_path).parts
        if not parts:
            continue

        top_level = parts[0]
        if len(parts) == 1:
            if top_level not in ALLOWED_ROOT_FILES:
                violations.append(f"File lạ ở thư mục gốc: {top_level}")
        elif top_level not in ALLOWED_ROOT_DIRS:
            violations.append(
                f"Thư mục lạ ở thư mục gốc: {top_level}/ (Chứa: {file_path})"
            )

    if violations:
        print("\n" + "=" * 70)
        print("🚨 [COMMIT BỊ CHẶN ĐỨNG]: AI Worker đã vi phạm quy định cấu trúc!")
        print("=" * 70)
        print("Phát hiện các tệp/thư mục rác nằm ngoài SỔ HỘ KHẨU (Whitelist):\n")
        for violation in violations:
            print(f"   ❌  {violation}")
        print("\n👉 YÊU CẦU: Hãy xóa hoặc di chuyển các file rác này trước khi commit.")
        print("=" * 70 + "\n")
        sys.exit(1)


def generate_tree():
    """Scan the repository and write a clean ASCII directory manifest."""
    lines = [
        "# " + "=" * 76,
        "# ARTIFICIAL-CRAFT // SỔ HỘ KHẨU REPOSITORY (SSOT DIRECTORY TREE)",
        "# Generated automatically by: scripts/generate_repo_tree.py",
        f"# Last Scan: {datetime.now(timezone.utc).isoformat()}",
        "# " + "=" * 76,
        "",
        "ARTIFICIAL-CRAFT/",
    ]

    def walk_dir(current_path: Path, prefix: str = ""):
        items = sorted(
            [
                item
                for item in current_path.iterdir()
                if item.name not in IGNORED_TREE_ITEMS
            ],
            key=lambda item: (item.is_file(), item.name.lower()),
        )

        for index, item in enumerate(items):
            is_last = index == len(items) - 1
            connector = "└── " if is_last else "├── "
            child_prefix = "    " if is_last else "│   "

            if item.is_dir():
                lines.append(f"{prefix}{connector}{item.name}/")
                walk_dir(item, prefix + child_prefix)
            else:
                lines.append(f"{prefix}{connector}{item.name}")

    walk_dir(REPO_ROOT)
    tree_path = REPO_ROOT / "TREE.txt"
    tree_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"✅ Đã cập nhật thành công Sổ hộ khẩu: {tree_path.relative_to(REPO_ROOT)}")


if __name__ == "__main__":
    if "--check-staged" in sys.argv:
        verify_staged_whitelist()
    generate_tree()
