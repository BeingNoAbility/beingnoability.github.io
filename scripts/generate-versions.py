#!/usr/bin/env python3
"""Generate a pure-static versions.js file from BeingNoAbility repositories at build time."""

from __future__ import annotations

import base64
import json
import os
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

OWNER = "BeingNoAbility"

PROJECTS = [
    {"id": "mpvhub", "repo": "mpvhub", "source": "release"},
    {"id": "uvu-player", "repo": "UvU-Player", "source": "release"},
    {"id": "orbis", "repo": "Orbis", "source": "release"},
    {"id": "openlist-glass", "repo": "OpenList-Glass", "source": "package"},
    {"id": "pooldeck", "repo": "PoolDeck", "source": "release"},
    {"id": "goforlinux", "repo": "GoForLinux", "source": "release-semver"},
    {"id": "aegisbox", "repo": "AegisBox", "source": "release"},
    {"id": "reldock", "repo": "RelDock", "source": "release-or-static", "default": "Live"},
    {"id": "webrtc-gateway", "repo": "WebRTC-Gateway", "source": "release"},
    {"id": "webrtc-gateway-gui", "repo": "WebRTC-Gateway-GUI", "source": "release"},
]

FALLBACK_VERSIONS = {
    "mpvhub": "v1.4.1",
    "uvu-player": "v1.3.1",
    "orbis": "v3.2.1",
    "openlist-glass": "v1.2.0",
    "pooldeck": "v1.7.3",
    "goforlinux": "v1.0.0",
    "aegisbox": "v1.1.2",
    "reldock": "Live",
    "webrtc-gateway": "v5.1.0",
    "webrtc-gateway-gui": "v1.8.0",
}


def github_get_json(url: str, *, quiet_404: bool = False) -> object | None:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "beingnoability-pages-builder",
    }
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"

    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        if quiet_404 and exc.code == 404:
            return None
        print(f"[warn] Failed to fetch {url}: {exc}", file=sys.stderr)
        return None
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
        print(f"[warn] Failed to fetch {url}: {exc}", file=sys.stderr)
        return None


def load_existing_versions(path: Path) -> dict[str, str]:
    versions = dict(FALLBACK_VERSIONS)
    if not path.is_file():
        return versions
    try:
        raw = path.read_text(encoding="utf-8")
        match = re.search(r"window\.__BNA_VERSIONS__\s*=\s*(\{[\s\S]*?\})\s*;", raw)
        if match:
            parsed = json.loads(match.group(1))
            if isinstance(parsed, dict):
                for k, v in parsed.items():
                    if isinstance(k, str) and isinstance(v, str) and v.strip():
                        versions[k] = v.strip()
    except Exception as exc:
        print(f"[warn] Could not parse existing {path}: {exc}", file=sys.stderr)
    return versions


def fetch_version(project: dict[str, str]) -> str | None:
    repo = project["repo"]
    source = project["source"]

    if source == "package":
        data = github_get_json(f"https://api.github.com/repos/{OWNER}/{repo}/contents/package.json")
        if isinstance(data, dict) and isinstance(data.get("content"), str):
            try:
                pkg = json.loads(base64.b64decode(data["content"]).decode("utf-8"))
                ver = str(pkg.get("version", "")).strip().lstrip("v")
                if ver:
                    return f"v{ver}"
            except Exception as exc:
                print(f"[warn] Failed to decode package.json for {repo}: {exc}", file=sys.stderr)
        return None

    if source == "release-semver":
        data = github_get_json(f"https://api.github.com/repos/{OWNER}/{repo}/releases?per_page=10")
        if isinstance(data, list):
            for rel in data:
                if not isinstance(rel, dict) or rel.get("draft"):
                    continue
                tag = str(rel.get("tag_name", "")).strip()
                if re.match(r"^v\d", tag):
                    return tag
        return None

    if source == "release-or-static":
        data = github_get_json(f"https://api.github.com/repos/{OWNER}/{repo}/releases/latest", quiet_404=True)
        if isinstance(data, dict):
            tag = str(data.get("tag_name", "")).strip()
            if tag:
                return tag
        return project.get("default")

    data = github_get_json(f"https://api.github.com/repos/{OWNER}/{repo}/releases/latest")
    if isinstance(data, dict):
        tag = str(data.get("tag_name", "")).strip()
        if tag:
            return tag
    return None


def main() -> int:
    out_path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("versions.js")
    baseline_path = Path("versions.js")
    versions = load_existing_versions(baseline_path)

    for project in PROJECTS:
        pid = project["id"]
        fetched = fetch_version(project)
        if fetched:
            versions[pid] = fetched
            print(f"[ok]   {pid}: {fetched}")
        else:
            print(f"[keep] {pid}: {versions.get(pid)} (fallback)")

    ordered = {p["id"]: versions[p["id"]] for p in PROJECTS}
    content = (
        "// Auto-generated at build time by scripts/generate-versions.py\n"
        f"window.__BNA_VERSIONS__ = {json.dumps(ordered, indent=2, ensure_ascii=False)};\n"
    )
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(content, encoding="utf-8")
    print(f"Wrote static versions to {out_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
