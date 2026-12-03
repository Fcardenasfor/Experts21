#!/usr/bin/env python3
"""Validate this project's Claude Code subagents and skills.

Checks the official format rules (frontmatter on line 1, required fields,
name rules, skill references) and project conventions (team size, sync with
CLAUDE.md, the roster and the routing map). Run from the repository root:

    python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py
"""
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
AGENTS_DIR = os.path.join(ROOT, ".claude", "agents")
SKILLS_DIR = os.path.join(ROOT, ".claude", "skills")
KNOWN_AGENT_FIELDS = {"name", "description", "tools", "disallowedTools", "model", "permissionMode", "maxTurns",
                      "autoCompactWindow", "skills", "mcpServers", "hooks", "memory", "background", "omitClaudeMd",
                      "effort", "isolation", "color", "initialPrompt", "experimental"}
KNOWN_SKILL_FIELDS = {"name", "description", "when_to_use", "argument-hint", "arguments", "disable-model-invocation",
                      "user-invocable", "allowed-tools", "disallowed-tools", "model", "effort", "context", "agent",
                      "background", "hooks", "paths", "shell", "metadata", "license", "compatibility"}
COLORS = {"red", "blue", "green", "yellow", "purple", "orange", "pink", "cyan"}
NAME_RE = re.compile(r"^[a-z0-9][a-z0-9-]*$")
AGENT_TOOLS_ALLOWED_AGENT = {"orchestrator", "engagement-lead"}

errors, warnings = [], []


def parse_frontmatter(path):
    text = open(path, encoding="utf-8").read()
    if not text.startswith("---\n"):
        errors.append(f"{rel(path)}: frontmatter must start with '---' on line 1")
        return None, text
    end = text.find("\n---", 4)
    if end < 0:
        errors.append(f"{rel(path)}: frontmatter has no closing '---'")
        return None, text
    raw, body = text[4:end], text[end + 4:]
    try:
        import yaml  # type: ignore
        data = yaml.safe_load(raw) or {}
    except ImportError:
        data = simple_yaml(raw)
    except Exception as exc:  # noqa: BLE001
        errors.append(f"{rel(path)}: YAML does not parse: {exc}")
        return None, body
    if not isinstance(data, dict):
        errors.append(f"{rel(path)}: frontmatter is not a mapping")
        return None, body
    return data, body


def simple_yaml(raw):
    """Minimal fallback parser for 'key: value' and '  - item' lists."""
    data, key = {}, None
    for line in raw.splitlines():
        if not line.strip():
            continue
        m = re.match(r"^\s+-\s+(.*)$", line)
        if m and key:
            data.setdefault(key, [])
            if not isinstance(data[key], list):
                data[key] = []
            data[key].append(m.group(1).strip())
            continue
        m = re.match(r"^([A-Za-z_-]+):\s*(.*)$", line)
        if m:
            key, val = m.group(1), m.group(2).strip()
            data[key] = val if val else []
    return data


def rel(path):
    return os.path.relpath(path, ROOT)


def as_list(value):
    if value is None:
        return []
    if isinstance(value, list):
        return [str(v).strip() for v in value]
    return [v.strip() for v in str(value).split(",") if v.strip()]


# ---- skills ----
skills = {}
for entry in sorted(os.listdir(SKILLS_DIR)) if os.path.isdir(SKILLS_DIR) else []:
    path = os.path.join(SKILLS_DIR, entry, "SKILL.md")
    if not os.path.isfile(path):
        continue
    data, body = parse_frontmatter(path)
    if data is None:
        continue
    name = str(data.get("name", entry))
    desc = str(data.get("description", "") or "")
    for field in data:
        if field not in KNOWN_SKILL_FIELDS:
            errors.append(f"{rel(path)}: unknown skill field '{field}' (Claude Code ignores it)")
    if name != entry:
        warnings.append(f"{rel(path)}: name '{name}' differs from folder '{entry}'")
    if not NAME_RE.match(name):
        errors.append(f"{rel(path)}: name '{name}' should be lowercase letters, digits and hyphens")
    if not desc:
        errors.append(f"{rel(path)}: missing description")
    if "<" in desc or ">" in desc:
        errors.append(f"{rel(path)}: description contains angle brackets")
    if len(desc) + len(str(data.get("when_to_use", "") or "")) > 1536:
        errors.append(f"{rel(path)}: description + when_to_use exceed 1,536 characters")
    if len(desc) > 250:
        warnings.append(f"{rel(path)}: description is long ({len(desc)} chars); skill listings share a budget")
    if body.count("\n") > 500:
        warnings.append(f"{rel(path)}: SKILL.md is over 500 lines")
    skills[name] = data

# ---- agents ----
agents = {}
for dirpath, _, files in os.walk(AGENTS_DIR):
    for f in sorted(files):
        if not f.endswith(".md"):
            continue
        path = os.path.join(dirpath, f)
        data, body = parse_frontmatter(path)
        if data is None:
            continue
        name = data.get("name")
        if not name:
            errors.append(f"{rel(path)}: missing required 'name'")
            continue
        name = str(name)
        if name in agents:
            errors.append(f"{rel(path)}: duplicate agent name '{name}'")
        if not NAME_RE.match(name) or len(name) > 256:
            errors.append(f"{rel(path)}: invalid agent name '{name}'")
        if not data.get("description"):
            errors.append(f"{rel(path)}: missing required 'description'")
        for field in data:
            if field not in KNOWN_AGENT_FIELDS:
                errors.append(f"{rel(path)}: unknown agent field '{field}' (Claude Code ignores it)")
        if data.get("color") and data["color"] not in COLORS:
            errors.append(f"{rel(path)}: invalid color '{data['color']}'")
        sk = as_list(data.get("skills"))
        if len(sk) > 32:
            errors.append(f"{rel(path)}: more than 32 preloaded skills")
        for s in sk:
            if s not in skills:
                errors.append(f"{rel(path)}: preloads unknown skill '{s}'")
            elif str(skills[s].get("disable-model-invocation", "")).lower() in ("true", "yes", "on", "1"):
                errors.append(f"{rel(path)}: preloads '{s}', which sets disable-model-invocation (cannot be preloaded)")
        tools = as_list(data.get("tools"))
        if any(t == "Agent" or t.startswith("Agent(") for t in tools) and name not in AGENT_TOOLS_ALLOWED_AGENT:
            warnings.append(f"{rel(path)}: has the Agent tool; convention reserves it for {sorted(AGENT_TOOLS_ALLOWED_AGENT)}")
        if str(data.get("model", "")) not in ("opus", "sonnet", "haiku", "fable", "inherit") and not str(data.get("model", "")).startswith("claude-"):
            errors.append(f"{rel(path)}: set 'model' to opus, sonnet or haiku (see docs/agent-brains.md)")
        if not os.path.isfile(os.path.join(ROOT, "knowledge", name, "README.md")):
            errors.append(f"{rel(path)}: missing knowledge/{name}/README.md")
        if f"knowledge/{name}/" not in body:
            errors.append(f"{rel(path)}: system prompt must tell the agent to read knowledge/{name}/ first")
        if "## Your personality" not in body or "Your name is" not in body:
            errors.append(f"{rel(path)}: missing '## Your personality' section with a first name")
        if len(body.strip()) < 200:
            warnings.append(f"{rel(path)}: system prompt is very short")
        agents[name] = data

# ---- team-level checks ----
n = len(agents)
if not 10 <= n <= 50:
    errors.append(f"team has {n} agents; target is 10-50")
for required in ("orchestrator", "meta-agent"):
    if required not in agents:
        errors.append(f"required agent '{required}' is missing")

used = {s for a in agents.values() for s in as_list(a.get("skills"))}
for s in skills:
    if s not in used:
        warnings.append(f"skill '{s}' is not preloaded by any agent")

total_desc = sum(len(str(a.get("description", ""))) for a in agents.values())
if total_desc / 4 > 15000:
    errors.append(f"combined agent descriptions are about {total_desc // 4} tokens (limit 15,000)")


def check_mentions(path, label, names):
    if not os.path.isfile(path):
        warnings.append(f"{label} not found at {rel(path)}")
        return
    text = open(path, encoding="utf-8").read()
    for nm in names:
        if f"`{nm}`" not in text:
            warnings.append(f"{label} does not mention `{nm}`")


check_mentions(os.path.join(ROOT, "CLAUDE.md"), "CLAUDE.md", agents)
check_mentions(os.path.join(ROOT, "docs", "agent-brains.md"), "docs/agent-brains.md", agents)
first_names = {}
for nm in agents:
    m = re.search(r"Your name is (\w+)", open(os.path.join(AGENTS_DIR, nm + ".md"), encoding="utf-8").read())
    if m:
        if m.group(1) in first_names:
            errors.append(f"agents `{nm}` and `{first_names[m.group(1)]}` share the first name {m.group(1)}")
        first_names[m.group(1)] = nm
if os.path.isdir(os.path.join(ROOT, "knowledge")):
    for d in os.listdir(os.path.join(ROOT, "knowledge")):
        if os.path.isdir(os.path.join(ROOT, "knowledge", d)) and d not in agents:
            warnings.append(f"knowledge/{d}/ has no matching agent")
check_mentions(os.path.join(ROOT, "docs", "expert-roster.md"), "docs/expert-roster.md", list(agents) + list(skills))
check_mentions(os.path.join(SKILLS_DIR, "expert-routing", "SKILL.md"), "expert-routing map",
               [a for a in agents if a != "orchestrator"])

# agent names referenced in backticks inside the routing map must exist
routing = os.path.join(SKILLS_DIR, "expert-routing", "SKILL.md")
if os.path.isfile(routing):
    for ref in set(re.findall(r"`([a-z0-9-]+)`", open(routing, encoding="utf-8").read())):
        if ref not in agents and ref not in skills:
            errors.append(f"expert-routing map references unknown agent `{ref}`")

print(f"Agents: {n}   Skills: {len(skills)}   Agent description size: ~{total_desc // 4} tokens")
for w in warnings:
    print(f"WARNING: {w}")
for e in errors:
    print(f"ERROR:   {e}")
print("OK" if not errors else f"{len(errors)} error(s)")
sys.exit(1 if errors else 0)
