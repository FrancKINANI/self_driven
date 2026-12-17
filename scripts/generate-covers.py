#!/usr/bin/env python3
"""Generate project cover SVGs (1200x800) in a shared dark/blueprint style.

Usage: python3 scripts/generate-covers.py <out_dir>
Then rasterize with: rsvg-convert -w 1200 -h 800 file.svg -o file.png
"""
import os
import sys

OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/covers_svg"

ACCENTS = {
    "orange": ("#ffb14e", "#ff7a1f"),
    "rose": ("#ff8a9b", "#ff4d6d"),
    "violet": ("#c9a4ff", "#a855f7"),
    "cyan": ("#7dd8ff", "#38bdf8"),
    "green": ("#86efac", "#22c55e"),
}

FONT = "Maple Mono"

GRID = """<pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
  <path d="M44 0H0V44" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
</pattern>"""


def frame(chip1, chip2, accent):
    a1, a2 = ACCENTS[accent]
    return f"""
<rect x="0" y="0" width="1200" height="800" fill="#0a0d15"/>
<rect x="0" y="0" width="1200" height="800" fill="url(#bgV)"/>
<rect x="0" y="0" width="1200" height="800" fill="url(#grid)" opacity="0.6"/>
<circle cx="600" cy="330" r="360" fill="url(#halo)" opacity="0.9"/>
<rect x="30" y="30" width="1140" height="740" rx="26" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="2"/>
<rect x="30" y="30" width="1140" height="6" rx="3" fill="{a2}"/>
<rect x="58" y="66" rx="7" width="150" height="30" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)"/>
<text x="133" y="86" font-family="{FONT}" font-size="13" fill="#9aa4b5" text-anchor="middle">{chip1}</text>
<rect x="1142" y="66" rx="7" width="0" height="0" fill="none"/>
"""


def bg_defs(a1, a2, glow):
    return f"""
<linearGradient id="bgV" x1="0" y1="0" x2="0.8" y2="1">
  <stop offset="0" stop-color="#101624"/>
  <stop offset="0.55" stop-color="#0a0d15"/>
  <stop offset="1" stop-color="#070a10"/>
</linearGradient>
<radialGradient id="halo">
  <stop offset="0" stop-color="{a1}" stop-opacity="0.20"/>
  <stop offset="0.55" stop-color="{a1}" stop-opacity="0.07"/>
  <stop offset="1" stop-color="{a1}" stop-opacity="0"/>
</radialGradient>
<radialGradient id="glow">
  <stop offset="0" stop-color="{glow}" stop-opacity="0.55"/>
  <stop offset="1" stop-color="{glow}" stop-opacity="0"/>
</radialGradient>
"""


def center(w=1200, h=800, cy=360):
    return f'<g transform="translate({w / 2},{cy})">'


def chip(x, y, w, text, color="#ffb14e"):
    return f"""
<rect x="{x - w/2}" y="{y - 13}" width="{w}" height="26" rx="13" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)"/>
<circle cx="{x - w/2 + 14}" cy="{y}" r="3" fill="{color}"/>
<text x="{x}" y="{y + 4}" font-family="{FONT}" font-size="12" fill="#d7dee8" text-anchor="middle">{text}</text>"""


def foot(left, right, a1):
    return f"""
<text x="66" y="746" font-family="{FONT}" font-size="14" fill="#5b6574">{left}</text>
<text x="1134" y="746" font-family="{FONT}" font-size="14" fill="#5b6574" text-anchor="end">{right}</text>
<circle cx="600" cy="742" r="5" fill="{a1}" opacity="0.85"/>
"""


def build(slug, title, motif_fn, accent="orange", chip1="self-driven", chip2="public build"):
    a1, a2 = ACCENTS[accent]
    glow = a2
    parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">',
        "<defs>", GRID, bg_defs(a1, a2, glow), "</defs>",
    ]
    parts.append(frame(chip1, chip2, accent))
    parts.append(center())
    parts.append(motif_fn(a1, a2))
    parts.append("</g>")
    parts.append(foot(f"{slug}", title, a1))
    parts.append("</svg>")
    return "\n".join(parts)


# ---------- motif functions (draw around 0,0) ----------
def m_maritime(a1, a2):
    return f"""
<circle r="150" fill="none" stroke="{a2}" stroke-opacity="0.55" stroke-width="2.5"/>
<circle r="104" fill="none" stroke="{a2}" stroke-opacity="0.28" stroke-width="1.5"/>
<circle r="58" fill="none" stroke="{a2}" stroke-opacity="0.22" stroke-width="1.5"/>
<path d="M0 0 L150 0 A150 150 0 0 0 106 106 Z" fill="{a1}" opacity="0.16"/>
<path d="M0 0 L140 -54 A150 150 0 0 1 150 0 Z" fill="{a2}" opacity="0.28"/>
<circle r="7" fill="{a1}"/><circle r="3" fill="#fff"/>
<g stroke="{a1}" stroke-width="5" stroke-linecap="round" opacity="0.9">
 <path d="M-108 96 l-22 -16 44 -10 -12 32 -20 -6z"/>
</g>
<g fill="{a2}">
 <rect x="128" y="-66" width="22" height="10" rx="2" transform="rotate(12)"/>
 <rect x="-150" y="34" width="22" height="10" rx="2" transform="rotate(-8)"/>
 <rect x="40" y="-148" width="18" height="9" rx="2"/>
</g>
<g stroke="#5fd3ff" stroke-width="3" fill="none" opacity="0.85">
 <path d="M-192 -150 l34 -14 -4 30 18 4 -18 22 -14 -16 -26 8z" fill="#5fd3ff" fill-opacity="0.15"/>
 <path d="M-212 -104 l52 -2" stroke-dasharray="6 6"/>
</g>
<path d="M-260 210 q130 -34 260 0 t260 0 t260 0" fill="none" stroke="#2a3446" stroke-width="3"/>
<path d="M-260 240 q130 34 260 0 t260 0 t260 0" fill="none" stroke="#222b3b" stroke-width="3"/>
{chip(-140, -210, 150, "SAR · Sentinel-1")}{chip(160, 210, 170, "YOLOv8 · INT8")}"""


def m_local_rag(a1, a2):
    return f"""
<g stroke="{a1}" stroke-width="4" fill="none" stroke-linecap="round">
 <path d="M-330 40 h250" stroke-dasharray="2 10"/>
 <path d="M-40 40 h80" stroke-dasharray="2 10"/>
 <path d="M120 40 h230" stroke-dasharray="2 10"/>
 <path d="M0 140 h240" stroke-dasharray="2 10"/>
</g>
<g fill="rgba(255,255,255,0.06)" stroke="#4a5870" stroke-width="2">
 <rect x="-330" y="-70" width="130" height="150" rx="10"/>
 <rect x="-330" y="-40" width="130" height="8" rx="4" fill="{a2}" fill-opacity="0.8" stroke="none"/>
 <rect x="-312" y="-18" width="90" height="9" rx="4.5" fill="rgba(255,255,255,0.22)" stroke="none"/>
 <rect x="-312" y="2" width="66" height="9" rx="4.5" fill="rgba(255,255,255,0.16)" stroke="none"/>
</g>
<g stroke="{a1}" stroke-width="2.5" fill="none">
 <circle cx="-40" cy="0" r="58"/><ellipse cx="-40" cy="0" rx="58" ry="24"/>
 <path d="M-40 -58 v16 M-40 42 v16 M-98 0 h16 M18 0 h16"/>
 <ellipse cx="-40" cy="0" rx="24" ry="58" stroke-opacity="0.5"/>
</g>
<circle cx="-40" cy="0" r="12" fill="{a2}" opacity="0.8"/>
<g>
 <rect x="120" y="-84" width="200" height="150" rx="14" fill="rgba(255,255,255,0.05)" stroke="{a1}" stroke-opacity="0.7" stroke-width="2.5"/>
 <path d="M150 -46 h140 M150 -22 h96 M150 2 h120" stroke="rgba(255,255,255,0.5)" stroke-width="7" stroke-linecap="round"/>
 <circle cx="286" cy="-46" r="16" fill="{a2}"/>
</g>
<g stroke="{a1}" stroke-width="3" fill="{a2}" fill-opacity="0.9">
 <path d="M410 -60 l16 30 30 16 -30 16 -16 30 -16 -30 -30 -16 30 -16 z"/>
</g>
{chip(-200, -190, 190, "local · private · RAG")}{chip(210, -190, 150, "MLflow · RAGAS")}"""


def m_ledgerline(a1, a2):
    return f"""
<g stroke="#2a3446" stroke-width="2" fill="none">
 <path d="M-330 120 H330"/>
</g>
<g>
 <rect x="-330" y="-170" width="150" height="110" rx="10" fill="rgba(255,255,255,0.05)" stroke="{a1}" stroke-opacity="0.5" stroke-width="2"/>
 <rect x="-308" y="-148" width="70" height="10" rx="5" fill="rgba(255,255,255,0.25)"/>
 <path d="M-308 -112 v36 m18 -20 v44 m18 -30 v64 m18 -14 v34" stroke="{a2}" stroke-width="7" stroke-linecap="round"/>
 <rect x="-320" y="-30" width="80" height="10" rx="5" fill="{a2}"/>
</g>
<g>
 <rect x="-140" y="-170" width="150" height="110" rx="10" fill="rgba(255,255,255,0.05)" stroke="{a1}" stroke-opacity="0.5" stroke-width="2"/>
 <circle cx="-78" cy="-126" r="18" fill="none" stroke="{a1}" stroke-width="3"/>
 <path d="M-87 -126 a12 12 0 0 1 18 0 M-84 -122 l5 5 9 -9" stroke="{a1}" stroke-width="3" fill="none" stroke-linecap="round"/>
 <path d="M-118 -60 h74" stroke="#5b6574" stroke-width="6" stroke-linecap="round"/>
</g>
<g>
 <rect x="50" y="-170" width="150" height="110" rx="10" fill="rgba(255,255,255,0.05)" stroke="{a1}" stroke-opacity="0.5" stroke-width="2"/>
 <path d="M70 -160 v64 M118 -160 v96 M166 -160 v44" stroke="{a1}" stroke-width="8" stroke-linecap="round" opacity="0.9"/>
 <path d="M70 -160 v64 M118 -160 v96 M166 -160 v44" stroke="#ffd9a8" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
</g>
<g>
 <rect x="240" y="-170" width="90" height="110" rx="10" fill="rgba(255,255,255,0.05)" stroke="{a1}" stroke-opacity="0.5" stroke-width="2"/>
 <text x="285" y="-92" font-family="{FONT}" font-size="11" fill="#9aa4b5" text-anchor="middle">paper</text>
 <text x="285" y="-76" font-family="{FONT}" font-size="11" fill="#9aa4b5" text-anchor="middle">only</text>
</g>
<g>
 <path d="M0 -30 l170 0 v-30 l180 60 -180 60 v-30 h-170 z" fill="{a2}" opacity="0.15" stroke="{a2}" stroke-width="2.5"/>
 <path d="M0 -18 h140 v26 h-140 z" fill="none" stroke="{a1}" stroke-width="2"/>
 <circle cx="0" cy="-18" r="9" fill="{a2}"/>
 <rect x="14" y="-6" width="13" height="26" rx="6.5" fill="rgba(0,0,0,0.25)" stroke="{a1}" stroke-width="2"/>
</g>
{chip(-210, 120, 150, "Mission Control")}{chip(-20, 120, 160, "Agent Room")}{chip(190, 120, 170, "compile-time seal")}"""


def m_agentpack(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <rect x="-330" y="-170" width="300" height="210" rx="14" fill="rgba(10,13,21,0.7)" stroke="#2a3446" stroke-width="2"/>
 <path d="M-330 -170 h300 l0 26 h-300 z" fill="{a2}" fill-opacity="0.85"/>
 <circle cx="-306" cy="-157" r="5" fill="#0a0d15"/><circle cx="-286" cy="-157" r="5" fill="#0a0d15"/><circle cx="-266" cy="-157" r="5" fill="#0a0d15"/>
 <text x="-200" y="-151" font-family="{FONT}" font-size="13" fill="#0a0d15">pn pack</text>
 <path d="M-300 -110 h90 M-300 -80 h150 M-300 -50 h70" stroke="#9aa4b5" stroke-width="6"/>
 <circle cx="-210" cy="-110" r="16" fill="none" stroke="{a1}" stroke-width="3"/>
</g>
<g>
 <rect x="30" y="-170" width="260" height="180" rx="12" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-opacity="0.55" stroke-width="2.5"/>
 <path d="M62 -40 h196" stroke="{a1}" stroke-width="3" stroke-dasharray="10 8" opacity="0.5"/>
 <path d="M110 -150 v120 M170 -150 v120 M230 -150 v120" stroke="#4a5870" stroke-width="3"/>
 <path d="M110 -150 h120 v120 h-120 z" fill="none" stroke="#4a5870" stroke-width="2.5"/>
 <rect x="150" y="-104" width="22" height="16" rx="3" fill="{a2}" opacity="0.9"/>
 <path d="M150 -96 h22" stroke="#0a0d15" stroke-width="3"/>
</g>
<g>
 <rect x="-80" y="-150" width="90" height="90" rx="14" fill="rgba(255,255,255,0.05)" stroke="{a2}" stroke-width="2.5"/>
 <circle cx="-35" cy="-105" r="16" fill="none" stroke="{a2}" stroke-width="3"/>
 <path d="M-45 -105 a13 13 0 0 1 20 0" stroke="{a2}" stroke-width="3" fill="none" stroke-linecap="round"/>
 <path d="M-35 -80 v-16 a8 8 0 0 0-8-8" stroke="{a2}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.7"/>
 <path d="M-35 -80 v10" stroke="{a2}" stroke-width="4" stroke-linecap="round"/>
</g>
{chip(-200, 150, 200, "config · skills · secrets")}{chip(60, 180, 180, "encrypted · versioned")}"""


def m_mome(a1, a2):
    return f"""
<g stroke="#2a3446" stroke-width="2" fill="rgba(255,255,255,0.02)">
 <path d="M-330 -120 v240 h660 v-240 z"/>
 <path d="M-330 -80 h660 M-330 -40 h660 M-330 0 h660 M-330 40 h660 M-330 80 h660 M-330 120 h660" stroke-opacity="0.6"/>
 <path d="M-260 -120 v240 M-180 -120 v240 M-100 -120 v240 M-20 -120 v240 M60 -120 v240 M140 -120 v240 M220 -120 v240 M300 -120 v240" stroke-opacity="0.6"/>
</g>
<g fill="none" stroke="{a1}" stroke-width="3">
 <path d="M-210 96 q30 -150 60 -60 t60 -40 t40 -50" stroke-dasharray="2 12" opacity="0.9"/>
 <circle cx="-212" cy="100" r="6" fill="{a1}"/>
</g>
<rect x="96" y="-86" width="58" height="40" rx="8" fill="none" stroke="{a2}" stroke-width="3"/>
<path d="M125 -86 v-18 M125 -86 l-18 -6 M125 -86 l18 -6" stroke="{a2}" stroke-width="3" fill="none"/>
<g>
 <rect x="-120" y="-98" width="240" height="130" rx="26" fill="#101724" stroke="{a1}" stroke-width="3"/>
 <rect x="-88" y="-76" width="72" height="26" rx="8" fill="none" stroke="#5fd3ff" stroke-width="2.5" opacity="0.9"/>
 <path d="M-52 -63 v-8 a8 8 0 0 0 -8 -8" fill="none" stroke="#5fd3ff" stroke-width="2.5" opacity="0.8"/>
 <circle cx="-52" cy="-50" r="4" fill="#5fd3ff"/>
 <rect x="16" y="-76" width="72" height="26" rx="8" fill="none" stroke="#5fd3ff" stroke-width="2.5" opacity="0.9"/>
 <circle cx="52" cy="-50" r="4" fill="#5fd3ff"/>
 <rect x="-88" y="-20" width="176" height="16" rx="8" fill="none" stroke="{a2}" stroke-width="2.5" opacity="0.7"/>
</g>
<g stroke="#9aa4b5" stroke-width="3.5" fill="#0a0d15">
 <rect x="-148" y="20" width="46" height="52" rx="10" fill="#151c2c"/>
 <circle cx="-125" cy="46" r="12" fill="#ffb14e"/>
 <circle cx="-125" cy="46" r="5" fill="#0a0d15"/>
 <rect x="100" y="20" width="46" height="52" rx="10" fill="#151c2c"/>
 <circle cx="123" cy="46" r="12" fill="#ffb14e"/>
 <circle cx="123" cy="46" r="5" fill="#0a0d15"/>
</g>
<path d="M-116 46 h70 M44 46 h56" stroke="{a1}" stroke-width="4"/>
<rect x="64" y="88" width="30" height="30" fill="none" stroke="{a2}" stroke-width="4"/>
{chip(-220, -170, 200, "map · localize · navigate")}{chip(200, -170, 160, "Gazebo + RViz")}"""


def m_momegen(a1, a2):
    return f"""
<g stroke="#2a3446" stroke-width="2" fill="rgba(255,255,255,0.02)">
 <circle cx="0" cy="-40" r="270" fill="none" stroke-dasharray="4 10" opacity="0.5"/>
 <circle cx="0" cy="-40" r="200" fill="none" stroke-dasharray="2 8" opacity="0.4"/>
</g>
<g stroke="#5b6574" stroke-width="2" fill="none">
 <rect x="-330" y="-170" width="660" height="290" rx="16"/>
 <path d="M-280 -150 h560 M-280 -110 h560 M-280 -70 h560 M-280 -30 h560 M-280 10 h560 M-280 50 h560 M-280 90 h560" stroke-opacity="0.5"/>
 <path d="M-280 -120 h560" stroke="{a2}" stroke-opacity="0.7" stroke-dasharray="14 10"/>
</g>
<g stroke="{a1}" stroke-width="2.5" fill="none">
 <circle cx="0" cy="-40" r="150"/>
 <circle cx="0" cy="-40" r="120" stroke-opacity="0.5"/>
 <path d="M-120 10 A60 60 0 0 1 120 10"/>
 <path d="M-150 -40 h60 M150 -40 h-60 M0 -190 v40 M0 110 v-40" stroke-opacity="0.7"/>
</g>
<g stroke="{a2}" stroke-width="3.5" fill="none">
 <rect x="-128" y="-22" width="80" height="76" rx="12"/>
 <rect x="48" y="-22" width="80" height="76" rx="12"/>
 <path d="M-128 -22 h80 v76 h-80 z"/>
 <circle cx="-88" cy="16" r="8" fill="{a2}" stroke="none"/>
 <circle cx="88" cy="16" r="8" fill="{a2}" stroke="none"/>
</g>
<g fill="none" stroke="#5fd3ff" stroke-width="3">
 <circle cx="-210" cy="-160" r="12"/><circle cx="210" cy="-160" r="12"/>
 <circle cx="-210" cy="90" r="12"/><circle cx="210" cy="90" r="12"/>
 <path d="M-198 -150 L-40 -40 M40 -40 L198 -150 M-198 78 L-40 -12 M40 -12 L198 78" stroke-opacity="0.5" stroke-dasharray="6 6"/>
</g>
{chip(-230, 160, 150, "URDF · xacro")}{chip(-30, 160, 170, "ROS1 Noetic")}{chip(170, 160, 150, "navigation")}"""


def m_trading(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round">
 <path d="M-310 130 H310 V-150" stroke="#2a3446" stroke-width="2.5"/>
 <g stroke="#4a5870" stroke-width="3">
  <path d="M-280 100 v-60 M-240 80 v-30 M-200 90 v-80 M-160 60 v40 M-120 90 v-110 M-80 50 v10 M-40 80 v-60 M0 70 v-30 M40 90 v-80 M80 60 v50 M120 80 v-90 M160 60 v20 M200 90 v-120 M240 50 v40 M280 80 v-60"/>
 </g>
 <path d="M-280 100 q80 -30 40 -60 t60 -80 t60 30 t70 -100" stroke="{a1}" stroke-width="5"/>
 <circle cx="-50" cy="-110" r="6" fill="{a2}"/>
</g>
<g>
 <path d="M-200 -140 h120 l-26 -26 h-94 z" fill="{a2}" fill-opacity="0.9"/>
 <path d="M-80 -166 h60 l-26 -26 h-34 z" fill="{a2}" fill-opacity="0.55"/>
 <text x="-140" y="-119" font-family="{FONT}" font-size="14" fill="#0a0d15" text-anchor="middle" font-weight="bold">BACKTEST</text>
</g>
{chip(-230, 190, 160, "neural nets")}{chip(10, 190, 180, "RL agents")}{chip(230, 190, 150, "risk first")}"""


def m_drone(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round">
 <path d="M-320 150 H320 V-160" stroke="#2a3446" stroke-width="2.5"/>
 <path d="M-280 110 l70 -40 40 50 90 -70 40 30" stroke="{a1}" stroke-width="4"/>
 <path d="M-70 100 l60 -70 110 40" stroke="{a2}" stroke-width="4" opacity="0.8"/>
</g>
<g>
 <path d="M-280 60 l-34 -18 v-30 h34 v30 z" fill="{a1}" opacity="0.35"/>
 <rect x="-296" y="-40" width="14" height="40" rx="7" fill="#9aa4b5" opacity="0.8"/>
</g>
<g stroke="#101624" stroke-width="3">
 <path d="M-76 -40 l-16 -12 v-24 h16 v24 z" fill="{a2}"/>
 <rect x="-84" y="-86" width="16" height="34" rx="8" fill="#9aa4b5" opacity="0.9"/>
 <path d="M-60 8 l-4 12" stroke="{a2}" stroke-width="2.5"/>
</g>
<g stroke="#101624" stroke-width="3">
 <path d="M60 -110 l-16 -12 v-24 h16 v24 z" fill="{a1}"/>
 <rect x="52" y="-156" width="16" height="34" rx="8" fill="#9aa4b5" opacity="0.9"/>
</g>
{chip(-240, 190, 170, "swarm · formation")}{chip(20, 190, 170, "collision-free")}{chip(240, 190, 150, "autonomy")}"""


def m_defi(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <polygon points="0,-160 140,-80 140,80 0,160 -140,80 -140,-80" fill="rgba(255,255,255,0.03)" stroke="{a1}" stroke-width="3"/>
 <polygon points="0,-106 92,-53 92,53 0,106 -92,53 -92,-53" fill="none" stroke="{a2}" stroke-width="2" stroke-dasharray="3 6"/>
 <circle cx="0" cy="-106" r="10" fill="{a2}"/><circle cx="92" cy="-53" r="10" fill="{a2}"/>
 <circle cx="92" cy="53" r="10" fill="{a2}"/><circle cx="0" cy="106" r="10" fill="{a2}"/>
 <circle cx="-92" cy="53" r="10" fill="{a2}"/><circle cx="-92" cy="-53" r="10" fill="{a2}"/>
 <circle cx="0" cy="0" r="16" fill="{a1}"/>
</g>
<path d="M-190 -190 h80 v34 h-80 z M-160 -214 h40 v24 h-40 z" fill="{a2}" opacity="0.8"/>
{chip(-240, 210, 180, "yield optimizer")}{chip(0, 210, 150, "DEX · pools")}{chip(220, 210, 160, "gas-aware")}"""


def m_voting(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <g stroke="{a2}" stroke-width="3">
  <path d="M-210 -80 h60 v60 h-60 z"/><path d="M-180 -60 h30 M-180 -38 h30" stroke-width="5"/>
 </g>
 <path d="M-140 -50 h120" stroke="{a1}" stroke-width="4" stroke-dasharray="2 14"/>
 <g stroke="{a2}" stroke-width="3">
  <path d="M20 -100 h70 v70 h-70 z"/><path d="M55 -78 h30 M55 -50 h30" stroke-width="5"/>
 </g>
 <path d="M100 -65 h110" stroke="{a1}" stroke-width="4" stroke-dasharray="2 14"/>
 <g stroke="{a2}" stroke-width="3">
  <path d="M190 -40 h60 v60 h-60 z"/><path d="M220 -18 h30" stroke-width="5"/>
 </g>
</g>
<path d="M-300 80 q90 -30 170 0 t170 0 t170 0" fill="none" stroke="#2a3446" stroke-width="3"/>
<path d="M-300 112 q90 30 170 0 t170 0 t170 0" fill="none" stroke="#222b3b" stroke-width="3"/>
{chip(-250, 200, 180, "immutable chain")}{chip(30, 200, 170, "cryptographic")}{chip(250, 200, 140, "vote")}"""


def m_vision(a1, a2):
    return f"""
<g>
 <rect x="-230" y="-140" width="460" height="280" rx="18" fill="#101724" stroke="#4a5870" stroke-width="2.5"/>
 <path d="M-230 -20 h90 q40 0 40 -40 v-20 q0 -20 20 -20 h110 M110 20 q20 0 20 -20 v-140 M-90 20 q-20 0 -20 -20 v-60 q0 -20 -20 -20 h-100" fill="none" stroke="#2a3446" stroke-width="2"/>
 <path d="M-160 -80 q60 10 120 -30 t120 10" fill="none" stroke="#5b6574" stroke-width="2" opacity="0.8"/>
</g>
<g fill="none" stroke-linecap="round">
 <rect x="-190" y="-120" width="110" height="80" rx="6" stroke="{a1}" stroke-width="3.5"/>
 <rect x="-40" y="-110" width="70" height="90" rx="6" stroke="{a2}" stroke-width="3.5"/>
 <rect x="90" y="-70" width="80" height="60" rx="6" stroke="#5fd3ff" stroke-width="3.5"/>
</g>
<g font-family="{FONT}" font-size="11" fill="#9aa4b5">
 <text x="-135" y="-96" text-anchor="middle">ship 0.92</text>
 <text x="-5" y="-86" text-anchor="middle">boat 0.87</text>
</g>
{chip(-230, 190, 170, "real-time CV")}{chip(10, 190, 170, "tracking")}{chip(230, 190, 160, "edge camera")}"""


def m_content(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round">
 <path d="M-190 -130 h120 l40 40 v150 h-160 z" stroke="{a1}" stroke-width="3"/>
 <path d="M-70 -130 v40 h40" stroke="{a1}" stroke-width="3"/>
 <path d="M-170 -80 h96 M-170 -50 h64" stroke="#9aa4b5" stroke-width="6"/>
 <path d="M-150 30 h-40 a20 20 0 0 1 20 -20 h20 z" fill="{a2}" opacity="0.9"/>
</g>
<path d="M-70 -30 q160 -60 250 20" stroke="{a2}" stroke-width="4" stroke-dasharray="2 10" opacity="0.9"/>
<g fill="none" stroke-linecap="round">
 <path d="M240 -90 q14 -40 34 -60" stroke="{a1}" stroke-width="5"/>
 <path d="M240 -90 q14 -40 34 -60" transform="rotate(72 240 -90)" stroke="{a1}" stroke-width="5"/>
 <path d="M240 -90 q14 -40 34 -60" transform="rotate(144 240 -90)" stroke="{a1}" stroke-width="5"/>
 <path d="M240 -90 q14 -40 34 -60" transform="rotate(216 240 -90)" stroke="{a1}" stroke-width="5"/>
 <path d="M240 -90 q14 -40 34 -60" transform="rotate(288 240 -90)" stroke="{a1}" stroke-width="5"/>
</g>
<path d="M-190 150 h380" stroke="#2a3446" stroke-width="3"/>
{chip(-240, 190, 170, "text · image · video")}{chip(10, 190, 150, "generation")}{chip(220, 190, 160, "LLM-driven")}"""


def m_home(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M0 -160 L-170 -30 v190 h340 v-190 z" stroke="{a1}" stroke-width="3.5" fill="rgba(255,255,255,0.03)"/>
 <path d="M-40 -160 v60 h80 v-60" fill="none" stroke="{a2}" stroke-width="3"/>
 <rect x="-80" y="30" width="60" height="60" rx="4" stroke="{a1}" stroke-width="3"/>
 <rect x="30" y="30" width="60" height="60" rx="4" stroke="{a1}" stroke-width="3"/>
 <path d="M-50 -10 v-60 h40 v60" fill="none" stroke="{a2}" stroke-width="3" opacity="0.7"/>
</g>
<g stroke="{a2}" stroke-width="2.5" opacity="0.85">
 <path d="M-260 -30 h50 M-260 0 h70"/>
</g>
<g fill="none" stroke="{a1}" stroke-width="2.5">
 <circle cx="0" cy="-180" r="16"/>
 <path d="M0 -164 v-20" stroke-width="4"/>
 <path d="M-160 40 h-46 M160 40 h46" stroke="#2a3446" stroke-width="3"/>
</g>
<circle cx="206" cy="-120" r="10" fill="none" stroke="#5fd3ff" stroke-width="2.5"/>
<circle cx="232" cy="-92" r="14" fill="none" stroke="#5fd3ff" stroke-width="2.5"/>
<circle cx="170" cy="-84" r="7" fill="none" stroke="#5fd3ff" stroke-width="2.5"/>
<path d="M206 -110 L226 -94 M196 -92 l-18 18" stroke="#5fd3ff" stroke-width="2.5" opacity="0.7"/>
{chip(-260, 180, 150, "automation")}{chip(-40, 180, 180, "sensors · scenes")}{chip(190, 180, 170, "offline first")}"""
def m_hello(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round">
 <rect x="-330" y="-150" width="660" height="300" rx="14" fill="rgba(13,17,27,0.92)" stroke="#4a5870" stroke-width="2"/>
 <path d="M-330 -106 h660" stroke="#2a3446" stroke-width="1.5"/>
 <circle cx="-300" cy="-128" r="6" fill="{a2}"/><circle cx="-280" cy="-128" r="6" fill="#ffd166"/><circle cx="-260" cy="-128" r="6" fill="#86efac"/>
 <text x="-30" y="-122" font-family="{FONT}" font-size="13" fill="#5b6574" text-anchor="middle">hello-world.sh</text>
</g>
<g font-family="{FONT}" font-size="17">
 <text x="-302" y="-76" fill="{a1}">&gt;</text>
 <text x="-278" y="-76" fill="#d7dee8">whoami</text>
 <text x="-112" y="-76" fill="#8b95a5">julius - self-taught builder</text>
 <text x="-302" y="-40" fill="{a1}">&gt;</text>
 <text x="-278" y="-40" fill="#d7dee8">pwd</text>
 <text x="-112" y="-40" fill="#8b95a5">/home/julius/src/self_driven</text>
 <text x="-302" y="-4" fill="{a1}">&gt;</text>
 <text x="-278" y="-4" fill="#d7dee8">npm run build</text>
 <text x="-112" y="-4" fill="#86efac">compiled in 4.2s</text>
 <text x="-302" y="32" fill="{a1}">&gt;</text>
 <text x="-278" y="32" fill="#d7dee8">hello, world !</text>
 <rect x="86" y="20" width="10" height="20" fill="{a1}"/>
</g>
<g stroke="{a2}" stroke-width="2.5" fill="none" opacity="0.9">
 <path d="M-220 150 q60 -16 110 -4" stroke-dasharray="4 8"/>
 <path d="M220 150 q-60 -16 -110 -4" stroke-dasharray="4 8"/>
</g>
{chip(-230, -205, 160, "learn in public")}{chip(180, -205, 170, "hello, world !")}{chip(0, 205, 190, "passion · curiosity · tinkering")}"""


def m_buildpublic(a1, a2):
    return f"""
<g fill="none" stroke="#9aa4b5" stroke-width="3" stroke-linecap="round">
 <path d="M0 -150 L-64 60 M0 -150 L64 60 M-46 20 h92"/>
 <path d="M0 -150 L0 60" stroke-width="2" stroke-opacity="0.4"/>
 <path d="M-38 -30 h76 M-30 -80 h60 M-20 -120 h40" stroke-opacity="0.8"/>
 <path d="M0 -150 a26 26 0 0 1 52 0" stroke="{a2}" stroke-width="4"/>
 <circle cx="52" cy="-150" r="6" fill="{a1}"/>
</g>
<g fill="none" stroke="{a1}" stroke-linecap="round">
 <path d="M0 -170 a110 110 0 0 1 104 -38" stroke-width="2.5" stroke-dasharray="3 9" stroke-opacity="0.55"/>
 <path d="M0 -182 a190 190 0 0 1 180 -62" stroke-width="2" stroke-dasharray="3 12" stroke-opacity="0.4"/>
 <path d="M0 -196 a270 270 0 0 1 236 -70" stroke-width="1.5" stroke-dasharray="2 14" stroke-opacity="0.3"/>
 <circle cx="104" cy="-208" r="5" fill="{a2}"/>
 <circle cx="180" cy="-244" r="4" fill="{a2}"/>
 <circle cx="236" cy="-266" r="3" fill="{a2}"/>
</g>
<path d="M-270 96 h112 l22 -30 l28 58 l32 -92 l26 56 h26 l22 8 h132" fill="none" stroke="{a2}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
<path d="M-270 124 h540" stroke="#2a3446" stroke-width="2"/>
{chip(-250, -220, 190, "no more private builds")}{chip(200, -220, 170, "shipping out loud")}{chip(-70, 210, 180, "commit · ship · repeat")}"""
def m_ant(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round">
 <rect x="-140" y="-170" width="280" height="230" rx="30" fill="rgba(17,23,36,0.9)" stroke="#4a5870" stroke-width="3"/>
 <rect x="-108" y="-136" width="216" height="18" rx="9" fill="rgba(255,255,255,0.06)" stroke="#5b6574"/>
 <circle cx="-84" cy="-127" r="4" fill="{a2}"/><circle cx="-66" cy="-127" r="4" fill="{a2}"/><circle cx="-48" cy="-127" r="4" fill="{a2}"/>
 <path d="M-100 -60 q80 -18 180 0 v40 q-90 14 -180 0 z" fill="rgba(255,255,255,0.04)" stroke="#5b6574" stroke-width="2"/>
</g>
<g stroke="{a1}" stroke-width="3" fill="none">
 <path d="M-120 130 q20 -40 34 -16 t32 -14 t30 -24" stroke-dasharray="2 10" opacity="0.8"/>
 <path d="M-70 150 l-14 -8 M-52 118 l-8 12 M116 60 l-12 6" stroke-opacity="0.7"/>
</g>
<g fill="{a2}">
 <circle cx="-126" cy="132" r="7"/><circle cx="-96" cy="112" r="6"/><circle cx="-70" cy="146" r="5"/>
 <circle cx="-46" cy="116" r="6"/><circle cx="-16" cy="132" r="5"/>
 <circle cx="12" cy="104" r="6"/><circle cx="112" cy="60" r="7"/><circle cx="92" cy="76" r="5"/>
</g>
<g stroke="#5fd3ff" stroke-width="2.5" fill="none" opacity="0.9">
 <path d="M140 -40 a52 52 0 0 1 -52 -52" stroke-dasharray="6 8"/>
 <circle cx="140" cy="-40" r="5" fill="#5fd3ff" stroke="none"/>
</g>
{chip(-220, -205, 190, "break the doomscroll")}{chip(180, -205, 160, "tiny · focused")}{chip(0, 215, 170, "Rust · desktop")}"""


def m_mlops(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <rect x="-330" y="-120" width="150" height="76" rx="12" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-opacity="0.6" stroke-width="2.5"/>
 <text x="-255" y="-72" font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">data ×4,180</text>
 <text x="-255" y="-54" font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">transactions</text>
 <rect x="-90" y="-120" width="150" height="76" rx="12" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-opacity="0.6" stroke-width="2.5"/>
 <text x="-15" y="-72" font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">dvc · clean</text>
 <text x="-15" y="-54" font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">feature store</text>
 <rect x="150" y="-120" width="150" height="76" rx="12" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-opacity="0.6" stroke-width="2.5"/>
 <text x="225" y="-72" font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">track · serve</text>
 <text x="225" y="-54" font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">MLflow</text>
 <path d="M-180 -82 h90 M60 -82 h90" stroke="{a2}" stroke-width="3" stroke-dasharray="3 10"/>
</g>
<g fill="none" stroke-linecap="round">
 <path d="M-300 90 H300 V-20" stroke="#2a3446" stroke-width="2.5"/>
 <g stroke="#4a5870" stroke-width="3">
  <path d="M-260 70 v-30 M-220 80 v-50 M-180 60 v-20 M-140 75 v-60 M-100 55 v20 M-60 70 v-40 M-20 60 v-10 M20 80 v-70 M60 50 v40 M100 70 v-55 M140 55 v25 M180 75 v-60 M220 60 v10 M260 80 v-45"/>
 </g>
 <path d="M-260 70 q80 -40 140 -10 t140 -70" stroke="{a1}" stroke-width="4"/>
 <path d="M-260 70 q80 -40 140 -10 t140 -70" stroke="#ffd9a8" stroke-width="2" opacity="0.6"/>
</g>
<g>
 <rect x="250" y="-150" width="90" height="34" rx="8" fill="{a2}" opacity="0.9"/>
 <text x="295" y="-128" font-family="{FONT}" font-size="12" fill="#0a0d15" text-anchor="middle" font-weight="bold">PROFIT</text>
</g>
{chip(-230, -200, 170, "mlops · end-to-end")}{chip(170, -200, 150, "experiment track")}{chip(0, 190, 170, "model lifecycle")}"""


def m_darija(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M-260 -80 h160 v80 a10 10 0 0 1 -10 10 h-90 l-24 26 v-26 h-36 a10 10 0 0 1 -10 -10 z" fill="rgba(255,255,255,0.05)" stroke="{a1}" stroke-opacity="0.7" stroke-width="3"/>
 <circle cx="-230" cy="-40" r="7" fill="{a2}"/><path d="M-252 -56 l14 -10 M-208 -56 l-14 -10" stroke="{a2}" stroke-width="2.5"/>
 <rect x="-250" y="-60" width="140" height="8" rx="4" fill="rgba(255,255,255,0.2)"/>
 <rect x="-250" y="-38" width="100" height="8" rx="4" fill="rgba(255,255,255,0.14)"/>
 <path d="M120 -40 h140 v80 a10 10 0 0 1 -10 10 h-90 l-24 26 v-26 h-16 a10 10 0 0 1 -10 -10 z" fill="rgba(255,255,255,0.05)" stroke="{a1}" stroke-opacity="0.7" stroke-width="3"/>
 <circle cx="150" cy="0" r="7" fill="{a2}"/><path d="M128 -16 l14 -10 M172 -16 l-14 -10" stroke="{a2}" stroke-width="2.5"/>
 <rect x="138" y="-20" width="110" height="8" rx="4" fill="rgba(255,255,255,0.2)"/>
 <path d="M70 -95 q0 -80 130 -80" stroke="#2a3446" stroke-width="2.5" stroke-dasharray="6 8"/>
</g>
<g font-family="{FONT}" font-size="16">
 <text x="-150" y="-110" fill="#86efac">+ positif</text>
 <text x="220" y="-110" fill="#ff8a9b">– negatif</text>
</g>
<g fill="none" stroke-linecap="round">
 <path d="M-260 120 h520" stroke="#2a3446" stroke-width="2.5"/>
 <g stroke="#4a5870" stroke-width="3">
  <path d="M-220 120 q30 -34 90 -6 t130 4 t150 -10" stroke="{a1}" stroke-width="4"/>
 </g>
 <circle cx="-220" cy="120" r="5" fill="{a2}"/><circle cx="150" cy="118" r="5" fill="{a2}"/><circle cx="300" cy="112" r="5" fill="{a2}"/>
</g>
{chip(-250, -205, 170, "500+ tweets")}{chip(180, -205, 190, "darija · dialectal")}{chip(0, 210, 170, "naive bayes")}"""


def m_ondevice(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <rect x="-70" y="-170" width="140" height="280" rx="26" fill="rgba(17,23,36,0.92)" stroke="{a1}" stroke-width="3"/>
 <rect x="-46" y="-142" width="92" height="8" rx="4" fill="#5b6574"/>
 <rect x="-46" y="-20" width="92" height="70" rx="10" fill="rgba(255,255,255,0.06)" stroke="#5b6574" stroke-width="2"/>
 <text x="0" y="10" font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">llama.cpp</text>
 <text x="0" y="28" font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">~1GB on-chip</text>
 <rect x="-20" y="74" width="40" height="16" rx="6" fill="none" stroke="{a2}" stroke-width="2.5"/>
</g>
<g fill="none" stroke-linecap="round">
 <rect x="110" y="-140" width="190" height="100" rx="14" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-opacity="0.6" stroke-width="2.5"/>
 <rect x="134" y="-114" width="120" height="10" rx="5" fill="rgba(255,255,255,0.2)"/>
 <rect x="134" y="-90" width="90" height="10" rx="5" fill="rgba(255,255,255,0.14)"/>
 <path d="M250 -100 q60 0 90 40" stroke="{a2}" stroke-width="2.5" stroke-dasharray="3 8"/>
 <circle cx="250" cy="-100" r="6" fill="none" stroke="{a2}" stroke-width="2.5"/>
</g>
<g>
 <path d="M-200 -40 l-40 40 m0 -40 l40 40" stroke="{a2}" stroke-width="3"/>
 <circle cx="-220" cy="-20" r="34" fill="none" stroke="{a2}" stroke-width="3"/>
 <path d="M-140 -168 h56 l-20 -20 h-36 z" fill="{a2}" opacity="0.9"/>
</g>
<path d="M-260 150 h520" stroke="#2a3446" stroke-width="2.5"/>
{chip(-250, -205, 170, "no cloud · on-device")}{chip(190, -205, 160, "100% offline")}{chip(0, 205, 170, "SLM · llama.cpp")}"""


def m_investment(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <g stroke="#2a3446" stroke-width="2.5" stroke-dasharray="3 10">
  <path d="M-142 -104 h52"/><path d="M-142 0 h52"/><path d="M-142 104 h52"/>
 </g>
 <path d="M-90 0 h44" stroke="{a2}" stroke-width="3"/>
 <path d="M-46 -6 l-10 6 10 6" fill="none" stroke="{a2}" stroke-width="3"/>
 <path d="M36 0 h44" stroke="{a2}" stroke-width="3" stroke-dasharray="5 7"/>
 <path d="M80 -6 l-10 6 10 6" fill="none" stroke="{a2}" stroke-width="3"/>
</g>
<g fill="rgba(255,255,255,0.05)" stroke="{a1}" stroke-opacity="0.55" stroke-width="2.5">
 <rect x="-330" y="-136" width="188" height="62" rx="11"/>
 <rect x="-330" y="-31" width="188" height="62" rx="11"/>
 <rect x="-330" y="74" width="188" height="62" rx="11"/>
</g>
<g font-family="{FONT}" font-size="13" fill="#9aa4b5">
 <text x="-236" y="-100" text-anchor="middle">FRED · macro series</text>
 <text x="-236" y="5" text-anchor="middle">coingecko · btc / eth</text>
 <text x="-236" y="110" text-anchor="middle">rss · news + commodities</text>
</g>
<g stroke="{a2}" stroke-width="2.5" fill="none" opacity="0.85">
 <ellipse cx="-14" cy="-84" rx="62" ry="18"/>
 <path d="M-76 -84 v168"/><path d="M48 -84 v168"/>
 <path d="M-76 84 a62 18 0 0 0 124 0"/>
 <path d="M-76 0 a62 18 0 0 0 124 0" stroke-opacity="0.5"/>
</g>
<text x="-14" y="6" font-family="{FONT}" font-size="13" fill="#d7dee8" text-anchor="middle">sqlite</text>
<text x="-14" y="24" font-family="{FONT}" font-size="12" fill="#7d8798" text-anchor="middle">wal · provenance</text>
<g fill="none" stroke-linecap="round">
 <path d="M124 96 h206 v-206 h-206 z" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-opacity="0.6" stroke-width="2.5"/>
 <path d="M124 66 h206" stroke="{a1}" stroke-opacity="0.5" stroke-width="2.5"/>
 <path d="M146 82 h44" stroke="{a2}" stroke-width="3"/>
 <path d="M146 30 v30 M182 12 v48 M218 26 v34 M254 4 v56 M290 22 v38" stroke="{a1}" stroke-width="5" opacity="0.85"/>
 <path d="M146 30 l36 -8 l36 4 l36 -16 l36 14" stroke="{a2}" stroke-width="3.5"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#7d8798">
 <text x="227" y="-56" text-anchor="middle">signals · returns · vol · drawdown</text>
 <text x="227" y="-38" text-anchor="middle">obs ids + config hash</text>
</g>
{chip(-250, -196, 210, "nothing invents a number")}{chip(210, 152, 200, "freshness fails closed")}"""


def m_kernel(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <polygon points="0,-108 94,-54 94,54 0,108 -94,54 -94,-54" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-width="3"/>
 <polygon points="0,-70 60,-35 60,35 0,70 -60,35 -60,-35" fill="none" stroke="{a2}" stroke-width="2" stroke-dasharray="3 7"/>
 <path d="M0 -70 v-46 M94 -54 h66 M94 54 h66 M0 70 v46 M-94 54 h-66 M-94 -54 h-66" stroke="#4a5870" stroke-width="2.5" stroke-dasharray="4 8"/>
 <path d="M-94 -54 l-30 -6 M0 -116 l0 -30 M94 -54 l14 -12" stroke="{a2}" stroke-width="2" stroke-opacity="0.5"/>
</g>
<text x="0" y="-6" font-family="{FONT}" font-size="15" fill="#d7dee8" text-anchor="middle">kernel</text>
<text x="0" y="16" font-family="{FONT}" font-size="11" fill="#7d8798" text-anchor="middle">policy · approvals</text>
<g fill="rgba(255,255,255,0.05)" stroke="#4a5870" stroke-width="2">
 <rect x="-330" y="-84" width="150" height="60" rx="10"/>
 <rect x="-330" y="24" width="150" height="60" rx="10"/>
 <rect x="180" y="-84" width="150" height="60" rx="10"/>
 <rect x="180" y="24" width="150" height="60" rx="10"/>
 <rect x="-80" y="154" width="160" height="58" rx="10"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">
 <text x="-255" y="-52">capability</text><text x="-255" y="-36">registry</text>
 <text x="-255" y="56">isolated worker</text><text x="-255" y="72">bounded grant</text>
 <text x="255" y="-52">versioned</text><text x="255" y="-36">contracts</text>
 <text x="255" y="56">approvals ·</text><text x="255" y="72">audit trail</text>
 <text x="0" y="180">store adapter</text><text x="0" y="196">sqlite · postgres</text>
</g>
<g fill="none" stroke="#5fd3ff" stroke-width="2.5" opacity="0.9">
 <path d="M0 -140 a44 44 0 0 1 44 44" stroke-dasharray="6 8"/>
 <circle cx="0" cy="-140" r="5" fill="#5fd3ff" stroke="none"/>
 <path d="M104 148 v-22 a16 16 0 0 1 32 0 v22 z"/>
 <path d="M112 148 h16" stroke-width="3"/>
</g>
{chip(-250, -196, 200, "untrusted → validated")}{chip(160, -196, 170, "rust · docs first")}{chip(60, 240, 200, "no implicit authority")}"""


def m_solana(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <rect x="-330" y="-120" width="250" height="170" rx="14" fill="rgba(10,13,21,0.7)" stroke="#2a3446" stroke-width="2"/>
 <path d="M-330 -120 h250 l0 28 h-250 z" fill="{a2}" fill-opacity="0.85"/>
 <circle cx="-306" cy="-106" r="5" fill="#0a0d15"/><circle cx="-286" cy="-106" r="5" fill="#0a0d15"/>
 <text x="-150" y="-100" font-family="{FONT}" font-size="13" fill="#0a0d15" text-anchor="middle">mini_vault · lib.rs</text>
 <path d="M-300 -60 h74 M-300 -34 h134 M-300 -8 h96" stroke="#9aa4b5" stroke-width="6"/>
 <path d="M-250 22 h170" stroke="{a1}" stroke-width="3" stroke-dasharray="2 12"/>
</g>
<g fill="none" stroke-linecap="round">
 <path d="M-76 0 h150" stroke="{a2}" stroke-width="3.5"/>
 <path d="M64 -8 l12 8 -12 8" stroke="{a2}" stroke-width="3.5"/>
 <text x="-2" y="-16" font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">instruction</text>
</g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <rect x="80" y="-96" width="250" height="192" rx="14" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-opacity="0.7" stroke-width="2.5"/>
 <ellipse cx="98" cy="-70" rx="12" ry="11" fill="none" stroke="{a2}" stroke-width="2.5"/>
 <circle cx="98" cy="-70" r="4" fill="{a2}"/>
 <path d="M86 -70 v-14 a12 12 0 0 1 24 0 v6" fill="none" stroke="{a2}" stroke-width="2.5"/>
 <text x="130" y="-64" font-family="{FONT}" font-size="13" fill="#d7dee8">Vault</text>
 <path d="M108 -30 h194" stroke="#2a3446" stroke-width="2"/>
 <text x="110" y="0" font-family="{FONT}" font-size="12" fill="#9aa4b5">balance: u64</text>
 <text x="110" y="34" font-family="{FONT}" font-size="12" fill="#9aa4b5">owner: program</text>
 <text x="110" y="68" font-family="{FONT}" font-size="12" fill="#7d8798">size fixed at init</text>
</g>
<g stroke="#5fd3ff" stroke-width="2.5" fill="none" opacity="0.85">
 <path d="M-300 96 a58 58 0 0 1 58 58" stroke-dasharray="6 8"/>
 <circle cx="-300" cy="96" r="5" fill="#5fd3ff" stroke="none"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#7d8798">
 <text x="-242" y="150">pda · seeds</text>
</g>
{chip(-250, -196, 240, "learning on-chain · localnet")}{chip(210, 152, 200, "anchor 1.1.2 · litesvm")}"""


def m_odysseus(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <rect x="-140" y="-170" width="280" height="330" rx="26" fill="rgba(17,23,36,0.92)" stroke="{a1}" stroke-width="3"/>
 <path d="M-140 -118 h280" stroke="#2a3446" stroke-width="2"/>
 <circle cx="-112" cy="-144" r="7" fill="{a2}"/><circle cx="-88" cy="-144" r="7" fill="#ffd166"/><circle cx="-64" cy="-144" r="7" fill="#86efac"/>
 <text x="0" y="-138" font-family="{FONT}" font-size="13" fill="#5b6574" text-anchor="middle">self-hosted workspace</text>
</g>
<g fill="rgba(255,255,255,0.05)" stroke="#4a5870" stroke-width="2">
 <rect x="-112" y="-94" width="224" height="46" rx="9"/>
 <rect x="-112" y="-38" width="224" height="46" rx="9"/>
 <rect x="-112" y="18" width="224" height="46" rx="9"/>
 <rect x="-112" y="74" width="224" height="46" rx="9"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#9aa4b5">
 <text x="-96" y="-66">chat · agents · tools · mcp</text>
 <text x="-96" y="-10">documents · notes · tasks</text>
 <text x="-96" y="46">email (imap/smtp) · calendar</text>
 <text x="-96" y="102">local models · cookbook · research</text>
</g>
<g fill="none" stroke="{a2}" stroke-width="2.5" opacity="0.95">
 <path d="M-300 -120 v-40 a26 26 0 0 1 52 0 v10"/>
 <path d="M-318 -110 h116 v70 a10 10 0 0 1 -10 10 h-96 a10 10 0 0 1 -10 -10 z" fill="rgba(255,255,255,0.05)"/>
 <circle cx="-260" cy="-76" r="7" fill="{a2}" stroke="none"/>
 <path d="M-260 -69 v22" stroke-width="4"/>
</g>
<g fill="none" stroke="#5fd3ff" stroke-width="2.5" opacity="0.9">
 <circle cx="214" cy="-120" r="26"/>
 <path d="M214 -134 v28 M200 -120 h28" stroke-width="2.5"/>
 <path d="M182 -40 h64 M188 30 h96 M164 96 h56" stroke="#2a3446" stroke-width="3"/>
</g>
{chip(-250, -196, 200, "credit · odysseus-dev")}{chip(200, 168, 210, "open source · agpl-3.0")}"""


def m_aegis(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.95">
 <path d="M0 -170 l140 34 v96 q0 96 -140 150 q-140 -54 -140 -150 v-96 z" fill="rgba(255,255,255,0.03)" stroke="{a1}" stroke-width="3" stroke-dasharray="10 9"/>
 <path d="M0 -128 l98 24 v78 q0 68 -98 108 q-98 -40 -98 -108 v-78 z" fill="none" stroke="{a2}" stroke-width="2" stroke-dasharray="4 10" opacity="0.8"/>
 <circle cx="0" cy="-24" r="26" fill="none" stroke="{a2}" stroke-width="3" opacity="0.7"/>
 <path d="M-14 -24 l10 10 l20 -22" stroke="{a2}" stroke-width="3.5" opacity="0.9"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#5b6574" text-anchor="middle">
 <text x="0" y="34">scope not fixed</text>
</g>
<g fill="none" stroke="#3a4557" stroke-width="2" stroke-dasharray="5 8">
 <rect x="-330" y="-46" width="120" height="92" rx="12"/>
 <rect x="210" y="-46" width="120" height="92" rx="12"/>
</g>
<g font-family="{FONT}" font-size="11" fill="#3f4a5c" text-anchor="middle">
 <text x="-270" y="4">?</text><text x="270" y="4">?</text>
</g>
<text x="0" y="182" font-family="{FONT}" font-size="13" fill="#5b6574" text-anchor="middle">intent published before the build</text>
{chip(-250, -196, 240, "planned · nothing built yet")}{chip(200, -196, 220, "reserved repository name")}"""


def m_oxo(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M-292 -66 h-28 l22 132 h156 l24 -96 h-158" stroke="{a1}" stroke-width="3"/>
 <path d="M-282 -20 h176" stroke="#2a3446" stroke-width="2" stroke-dasharray="3 8"/>
 <path d="M-170 20 l30 30 l0 -52 z" fill="rgba(255,255,255,0.05)" stroke="{a2}" stroke-width="2.5"/>
 <circle cx="-246" cy="52" r="13" fill="none" stroke="{a2}" stroke-width="2.5"/>
 <circle cx="-200" cy="52" r="13" fill="none" stroke="{a2}" stroke-width="2.5"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">
 <text x="-246" y="-84">panier</text>
 <text x="-246" y="98">personnel</text>
</g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M10 92 v-196 h290 v196" stroke="#2a3446" stroke-width="2"/>
 <path d="M34 64 l50 -26 l52 12 l52 -44 l50 -18 l44 10" stroke="{a2}" stroke-width="3.5"/>
 <g fill="{a2}" stroke="none">
  <circle cx="34" cy="64" r="5"/><circle cx="84" cy="38" r="5"/><circle cx="136" cy="50" r="5"/>
  <circle cx="188" cy="6" r="5"/><circle cx="238" cy="-12" r="5"/><circle cx="282" cy="-2" r="5"/>
 </g>
 <path d="M34 40 h248" stroke="#3a4557" stroke-width="2" stroke-dasharray="3 8"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#7d8798">
 <text x="155" y="-144" text-anchor="middle">IPC national · +1,9 % sur un an</text>
 <text x="155" y="-124" text-anchor="middle">HCP · octobre 2026 · source datée</text>
</g>
{chip(-230, -196, 210, "hypothèses visibles")}{chip(196, 150, 220, "aucun chiffre sans source")}"""


def m_jarvis(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <circle r="118" fill="url(#glow)" stroke="none"/>
 <circle r="96" fill="none" stroke="{a1}" stroke-opacity="0.7" stroke-width="2.5"/>
 <circle r="72" fill="none" stroke="{a2}" stroke-opacity="0.8" stroke-width="2" stroke-dasharray="4 9"/>
 <circle r="48" fill="rgba(255,255,255,0.05)" stroke="{a1}" stroke-width="2.5"/>
 <path d="M-30 0 h12 l8 -22 l10 44 l8 -34 l8 24 l8 -12 h8" stroke="{a2}" stroke-width="3"/>
</g>
<g fill="rgba(255,255,255,0.05)" stroke="#4a5870" stroke-width="2">
 <rect x="-330" y="-54" width="118" height="108" rx="12"/>
 <rect x="212" y="-54" width="118" height="108" rx="12"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">
 <text x="-271" y="-12">notes</text><text x="-271" y="10">AGENTS.md</text>
 <text x="-271" y="32">mémoire</text>
 <text x="271" y="-12">écran</text><text x="271" y="10">pointer</text>
 <text x="271" y="32">cliquer</text>
</g>
<g fill="none" stroke="#5fd3ff" stroke-width="2.5" opacity="0.9">
 <path d="M-212 0 h78" stroke-dasharray="5 8"/>
 <path d="M134 0 h78" stroke-dasharray="5 8"/>
 <path d="M250 118 l26 34 l-12 2 l10 18 l-10 6 l-10 -18 l-9 9 z" fill="rgba(255,255,255,0.06)" stroke="#5fd3ff"/>
</g>
{chip(-230, -196, 210, "parler · voir · agir")}{chip(206, -196, 220, "credit · eric tech · agpl")}"""


def m_security(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <circle r="176" fill="none" stroke="#2a3446" stroke-width="2" stroke-dasharray="3 10"/>
 <circle r="132" fill="none" stroke="{a1}" stroke-opacity="0.55" stroke-width="2"/>
 <circle r="88" fill="none" stroke="{a2}" stroke-opacity="0.75" stroke-width="2" stroke-dasharray="5 9"/>
 <circle r="44" fill="rgba(255,255,255,0.05)" stroke="{a1}" stroke-width="2.5"/>
 <path d="M0 -18 a16 16 0 0 1 16 16 v6 h-32 v-6 a16 16 0 0 1 16 -16 z" fill="none" stroke="{a2}" stroke-width="2.5"/>
 <rect x="-14" y="2" width="28" height="22" rx="4" fill="{a2}" stroke="none"/>
 <path d="M-176 0 h-70 M176 0 h70 M0 176 v40" stroke="#3a4557" stroke-width="2" stroke-dasharray="4 8"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#7d8798" text-anchor="middle">
 <text x="0" y="-152">zone de confiance</text>
 <text x="0" y="-196">adversaire nommé</text>
 <text x="0" y="230">contrôle mesuré</text>
 <text x="-254" y="-8">entrée</text>
 <text x="254" y="-8">outils</text>
</g>
<g fill="rgba(255,255,255,0.05)" stroke="#4a5870" stroke-width="2">
 <rect x="-330" y="-150" width="124" height="54" rx="10"/>
 <rect x="206" y="-150" width="124" height="54" rx="10"/>
</g>
<g font-family="{FONT}" font-size="11" fill="#9aa4b5" text-anchor="middle">
 <text x="-268" y="-118">prompt injecté</text>
 <text x="268" y="-118">effet réel</text>
</g>
{chip(-230, -196, 240, "principe avant l'outil")}{chip(200, 150, 240, "système · réseau · ia")}"""


def m_paranoid(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <circle r="150" fill="none" stroke="#2a3446" stroke-width="2" stroke-dasharray="3 10"/>
 <circle r="112" fill="none" stroke="{a1}" stroke-opacity="0.55" stroke-width="2"/>
 <circle r="74" fill="none" stroke="{a2}" stroke-opacity="0.75" stroke-width="2" stroke-dasharray="5 9"/>
 <circle r="38" fill="rgba(255,255,255,0.05)" stroke="{a1}" stroke-width="2.5"/>
 <path d="M-16 -6 a16 16 0 0 1 16 -12 a16 16 0 0 1 16 12 v4 h-32 z" fill="none" stroke="{a2}" stroke-width="2"/>
 <rect x="-16" y="-2" width="32" height="24" rx="4" fill="{a2}" stroke="none"/>
 <path d="M150 0 h74 M112 100 l52 48 M-150 0 h-74 M-112 -100 l-52 -48" stroke="{a2}" stroke-width="2.5" stroke-dasharray="5 8" opacity="0.8"/>
</g>
<g font-family="{FONT}" font-size="11" fill="#7d8798">
 <text x="238" y="-12">tor · circuit</text>
 <text x="182" y="170">netns</text>
 <text x="-330" y="-12">rewrite</text>
 <text x="-300" y="-160">zkapi</text>
</g>
<g fill="rgba(255,255,255,0.05)" stroke="#4a5870" stroke-width="2">
 <rect x="-330" y="-96" width="108" height="58" rx="10"/>
 <rect x="222" y="-54" width="108" height="58" rx="10"/>
</g>
<g font-family="{FONT}" font-size="11" fill="#9aa4b5" text-anchor="middle">
 <text x="-276" y="-70">prompt local</text>
 <text x="276" y="-28">provider</text>
</g>
{chip(-230, -196, 220, "tier · refuse de mentir")}{chip(200, 150, 210, "threat model d'abord")}"""


def m_bots(a1, a2):
    return f"""
<g fill="rgba(255,255,255,0.04)" stroke="#4a5870" stroke-width="2">
 <rect x="-300" y="-150" width="180" height="120" rx="14"/>
 <rect x="-95" y="-150" width="180" height="120" rx="14"/>
 <rect x="110" y="-150" width="180" height="120" rx="14"/>
 <rect x="-300" y="0" width="180" height="120" rx="14"/>
 <rect x="-95" y="0" width="180" height="120" rx="14"/>
 <rect x="110" y="0" width="180" height="120" rx="14" stroke="{a2}" stroke-width="3"/>
</g>
<g fill="none" stroke="{a1}" stroke-width="2.5">
 <circle cx="-196" cy="-118" r="16"/><circle cx="9" cy="-118" r="16"/><circle cx="214" cy="-118" r="16"/>
 <circle cx="-196" cy="32" r="16"/><circle cx="9" cy="32" r="16"/><circle cx="214" cy="32" r="16" stroke="{a2}"/>
</g>
<g fill="{a1}" stroke="none">
 <circle cx="-196" cy="-118" r="4"/><circle cx="9" cy="-118" r="4"/><circle cx="214" cy="-118" r="4"/>
 <circle cx="-196" cy="32" r="4"/><circle cx="9" cy="32" r="4"/><circle cx="214" cy="32" r="4" fill="{a2}"/>
</g>
<g font-family="{FONT}" font-size="11" fill="#9aa4b5" text-anchor="middle">
 <text x="-196" y="-84">bot · mémoire</text>
 <text x="9" y="-84">bot · outils</text>
 <text x="214" y="-84">bot · routines</text>
 <text x="-196" y="66">workspace</text>
 <text x="9" y="66">artefacts</text>
 <text x="214" y="66">no network</text>
</g>
<g fill="none" stroke="{a2}" stroke-width="2" stroke-dasharray="5 8" opacity="0.8">
 <path d="M-18 194 h36 M0 176 v36" />
 <path d="M-300 178 h600" stroke="#2a3446"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#7d8798" text-anchor="middle">
 <text x="0" y="214">kernel · approbations · audit</text>
</g>
{chip(-230, -196, 230, "le roster avant le chat")}{chip(196, -196, 210, "spec · no runtime yet")}"""


def m_workflow(a1, a2):
    return f"""
<g fill="rgba(255,255,255,0.05)" stroke="#4a5870" stroke-width="2">
 <rect x="-330" y="-70" width="140" height="108" rx="12"/>
 <rect x="-170" y="-70" width="140" height="108" rx="12"/>
 <rect x="-10" y="-70" width="140" height="108" rx="12"/>
 <rect x="150" y="-70" width="140" height="108" rx="12" stroke="{a2}" stroke-width="2.5"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#d7dee8" text-anchor="middle">
 <text x="-260" y="-16">spec</text><text x="-100" y="-16">plan</text>
 <text x="60" y="-16">execute</text><text x="220" y="-16">verify</text>
</g>
<g font-family="{FONT}" font-size="11" fill="#7d8798" text-anchor="middle">
 <text x="-260" y="10">intent</text><text x="-100" y="10">tasks</text>
 <text x="60" y="10">agent</text><text x="220" y="10">evidence</text>
</g>
<g fill="none" stroke="{a2}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
 <path d="M-190 -16 h-28 M-176 -22 l8 6 l-8 6"/>
 <path d="M-30 -16 h-28 M-16 -22 l8 6 l-8 6"/>
 <path d="M130 -16 h-28 M144 -22 l8 6 l-8 6"/>
</g>
<g fill="none" stroke="#5fd3ff" stroke-width="3" opacity="0.9">
 <path d="M196 96 l22 24 l40 -54" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M-330 116 h660" stroke="#2a3446" stroke-width="2" stroke-dasharray="3 9"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#7d8798" text-anchor="middle">
 <text x="0" y="150">quality per change · not merge count</text>
</g>
{chip(-230, -196, 220, "workflow &gt; tool")}{chip(206, -196, 210, "runtime evidence")}"""


def m_spec(a1, a2):
    return f"""
<g fill="rgba(10,13,21,0.7)" stroke="#2a3446" stroke-width="2">
 <rect x="-290" y="-150" width="190" height="250" rx="12"/>
 <rect x="-110" y="-125" width="190" height="250" rx="12"/>
 <rect x="70" y="-100" width="190" height="250" rx="12" stroke="{a2}" stroke-width="2.5"/>
</g>
<g stroke="#9aa4b5" stroke-width="6" stroke-linecap="round">
 <path d="M-262 -110 h120 M-262 -82 h96 M-262 -54 h130 M-262 -26 h74"/>
 <path d="M-82 -85 h120 M-82 -57 h96 M-82 -29 h130 M-82 -1 h74"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#7d8798">
 <text x="-195" y="20">spec.md</text><text x="-195" y="42">what &amp; why</text>
 <text x="-15" y="45">plan.md</text><text x="-15" y="67">how</text>
 <text x="165" y="70">tasks.md</text><text x="165" y="92">order</text>
</g>
<g fill="none" stroke="{a2}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
 <path d="M-100 160 h250"/><path d="M138 152 l14 8 l-14 8"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#7d8798" text-anchor="middle">
 <text x="20" y="196">clarify → analyze → implement</text>
</g>
{chip(-230, -196, 230, "specs are policy")}{chip(206, -196, 210, "&lt; 300 lines of context")}"""


def m_oauth(a1, a2):
    return f"""
<g fill="rgba(17,23,36,0.92)" stroke="{a1}" stroke-width="2.5">
 <rect x="-330" y="-120" width="250" height="180" rx="16"/>
 <path d="M-330 -74 h250" stroke="#2a3446" stroke-width="2"/>
 <circle cx="-306" cy="-96" r="6" fill="{a2}"/>
 <circle cx="-286" cy="-96" r="6" fill="#ffd166"/>
 <circle cx="-266" cy="-96" r="6" fill="#86efac"/>
 <text x="-230" y="-90" font-family="{FONT}" font-size="12" fill="#7d8798">agent · mcp client</text>
</g>
<g fill="rgba(255,255,255,0.05)" stroke="#4a5870" stroke-width="2">
 <rect x="-306" y="-52" width="202" height="40" rx="8"/>
 <rect x="-306" y="0" width="202" height="40" rx="8"/>
 <rect x="-306" y="52" width="202" height="40" rx="8" stroke="{a2}" stroke-width="2.5"/>
</g>
<g font-family="{FONT}" font-size="11" fill="#9aa4b5">
 <text x="-292" y="-27">oauth · pkce</text>
 <text x="-292" y="25">discovery</text>
 <text x="-292" y="77">no /register</text>
</g>
<g fill="none" stroke="#5fd3ff" stroke-width="2.5">
 <path d="M-80 30 h100" stroke-dasharray="5 8"/><path d="M8 22 l14 8 l-14 8" stroke-dasharray="none"/>
</g>
<g fill="none" stroke="{a2}" stroke-width="2.5">
 <circle cx="170" cy="0" r="96" fill="rgba(255,255,255,0.03)"/>
 <path d="M170 -34 a26 26 0 0 1 26 26 v10 h-52 v-10 a26 26 0 0 1 26 -26 z" fill="none"/>
 <rect x="148" y="2" width="44" height="34" rx="6" fill="{a2}" stroke="none"/>
 <path d="M170 -70 v-16 M232 -44 l12 -12 M244 4 h16" stroke="#3a4557" stroke-linecap="round"/>
</g>
<g font-family="{FONT}" font-size="11" fill="#7d8798" text-anchor="middle">
 <text x="170" y="120">allowlist · approved clients</text>
</g>
{chip(-250, -196, 230, "the oauth wall")}{chip(196, 160, 220, "negative result · documented")}"""

def m_anomaly(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M-40 -170 h80 v50 q0 22 30 38 v212 q0 30 -30 30 h-80 q-30 0 -30 -30 v-212 q0 -16 30 -38 z" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-width="3"/>
 <path d="M-40 -170 h80 M-40 -150 h80" stroke="{a2}" stroke-width="2.5"/>
 <path d="M-86 -60 q30 16 60 0 t60 0" stroke="#2a3446" stroke-width="2"/>
</g>
<g fill="none" stroke="#3a4557" stroke-width="1.5" opacity="0.85">
 <rect x="176" y="-130" width="156" height="240" rx="8" fill="rgba(255,255,255,0.03)"/>
 <path d="M215 -130 v240 M254 -130 v240 M293 -130 v240 M176 -82 h156 M176 -34 h156 M176 14 h156 M176 62 h156"/>
</g>
<rect x="226" y="-78" width="44" height="44" rx="6" fill="{a2}" fill-opacity="0.26" stroke="{a2}" stroke-width="2"/>
<circle cx="248" cy="-56" r="8" fill="{a2}"/>
<circle cx="-14" cy="40" r="10" fill="{a2}" opacity="0.7"/>
<circle cx="10" cy="90" r="7" fill="{a2}" opacity="0.5"/>
<path d="M-60 -20 l14 -10 l-8 18 l16 -4" stroke="{a2}" stroke-width="2.5"/>
<g font-family="{FONT}" font-size="12" fill="#7d8798" text-anchor="middle">
 <text x="254" y="138">anomaly map · 32x32</text>
</g>
{chip(-230, -196, 220, "normal-only fit · 209 good")}{chip(190, 178, 230, "sealed test · 83 images")}"""


def m_data_agent(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <rect x="-330" y="-120" width="230" height="150" rx="22" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-width="2.5"/>
 <path d="M-270 30 l-16 42 l52 -34" stroke="{a1}" stroke-width="2.5"/>
 <path d="M-292 -60 h150 M-292 -30 h110 M-292 0 h128" stroke="#9aa4b5" stroke-width="6" opacity="0.6"/>
</g>
<g fill="none" stroke="{a2}" stroke-width="2.5">
 <ellipse cx="180" cy="-90" rx="80" ry="28" fill="rgba(255,255,255,0.03)"/>
 <path d="M100 -90 v110 q0 28 80 28 t80 -28 v-110"/>
 <path d="M100 -50 q0 28 80 28 t80 -28 M100 -8 q0 28 80 28 t80 -28" stroke="#5b6574" stroke-width="1.5"/>
</g>
<g fill="none" stroke="#5fd3ff" stroke-width="2.5">
 <path d="M-50 40 h120" stroke-dasharray="5 8"/>
 <path d="M64 30 l12 10 l-12 10"/>
 <rect x="-70" y="-146" width="160" height="46" rx="8" fill="rgba(255,255,255,0.04)" stroke="{a2}"/>
 <path d="M-50 -123 l10 10 l20 -24" stroke-width="3"/>
</g>
<g font-family="{FONT}" font-size="11" fill="#9aa4b5" text-anchor="middle">
 <text x="-215" y="-84">sabi</text>
 <text x="20" y="-118" fill="#d7dee8">evidence</text>
 <text x="180" y="82">olist · semantic registry</text>
</g>
{chip(-230, -196, 230, "closed capabilities")}{chip(190, 160, 250, "definition · filters · SQL")}"""


def m_nyc(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <rect x="-300" y="-150" width="380" height="260" rx="14" fill="rgba(255,255,255,0.03)" stroke="#3a4557" stroke-width="2"/>
 <path d="M-260 -150 v260 M-210 -150 v260 M-160 -150 v260 M-110 -150 v260 M-60 -150 v260 M-10 -150 v260 M40 -150 v260" stroke="#222b3b" stroke-width="2"/>
 <path d="M-300 -110 h380 M-300 -60 h380 M-300 -10 h380 M-300 40 h380" stroke="#222b3b" stroke-width="2"/>
 <path d="M-250 20 l80 -50 l70 20 l80 -70" stroke="{a2}" stroke-width="4"/>
 <g fill="{a2}" stroke="none">
  <circle cx="-250" cy="20" r="7"/><circle cx="-170" cy="-30" r="7"/><circle cx="-100" cy="-10" r="7"/><circle cx="-20" cy="-80" r="7"/>
 </g>
 <rect x="110" y="-130" width="190" height="60" rx="10" fill="rgba(255,255,255,0.05)" stroke="{a1}" stroke-width="2"/>
 <rect x="110" y="-55" width="190" height="60" rx="10" fill="rgba(255,255,255,0.05)" stroke="{a1}" stroke-width="2"/>
 <rect x="110" y="20" width="190" height="60" rx="10" fill="rgba(255,255,255,0.05)" stroke="{a2}" stroke-width="2"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">
 <text x="205" y="-94">HDFS · raw/clean/agg</text>
 <text x="205" y="-19">MapReduce · aggregates</text>
 <text x="205" y="56">MongoDB · Redis cache</text>
</g>
{chip(-230, -196, 220, "TLC · 167.9M rows")}{chip(190, 160, 260, "48 files · 3 schema variants")}"""


def m_meteo(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M-230 60 q-60 0 -60 -50 q0 -46 50 -50 q12 -54 70 -54 q58 0 72 48 q54 -6 62 42 q6 44 -40 50 q-30 8 -74 8" stroke="{a1}" stroke-width="3" fill="rgba(255,255,255,0.03)"/>
 <g stroke="{a2}" stroke-width="3">
  <path d="M-170 84 l-14 28 M-116 84 l-14 28 M-62 84 l-14 28"/>
 </g>
 <rect x="120" y="-110" width="130" height="130" rx="14" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-width="2.5"/>
 <g stroke="{a2}" stroke-width="2.5">
  <path d="M120 -90 h-24 M120 -50 h-24 M120 -10 h-24 M250 -90 h24 M250 -50 h24 M250 -10 h24"/>
  <path d="M150 -110 v-22 M190 -110 v-22 M230 -110 v-22 M150 20 v22 M190 20 v22 M230 20 v22"/>
 </g>
 <g font-family="{FONT}" font-size="12" fill="#d7dee8" text-anchor="middle">
  <text x="185" y="-36">ESP32</text>
 </g>
 <g stroke="#5fd3ff" stroke-width="2.5" fill="none" opacity="0.9">
  <path d="M-230 -120 q60 -30 120 0 M-250 -156 q80 -40 160 0"/>
 </g>
</g>
{chip(-230, -196, 210, "ESP32 · MQTT · QoS 1")}{chip(190, 160, 250, "1–3 h forecast · rain alert")}"""

def m_subtext(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <rect x="-150" y="-160" width="300" height="320" rx="16" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-width="2.5"/>
 <path d="M-114 -110 h150 M-114 -76 h220 M-114 -42 h190 M-114 -8 h220" stroke="#9aa4b5" stroke-width="6" opacity="0.55"/>
 <rect x="-70" y="26" width="190" height="84" rx="10" fill="rgba(255,255,255,0.04)" stroke="{a2}" stroke-width="2"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#d7dee8" text-anchor="middle">
 <text x="25" y="62">sourced · dated</text>
 <text x="25" y="86" fill="#9aa4b5">conflicts kept · gaps named</text>
</g>
<g fill="none" stroke="{a2}" stroke-width="2.5">
 <path d="M-196 -100 h-60 M-196 20 h-60 M196 -100 h60 M196 20 h60" stroke-dasharray="5 8"/>
 <circle cx="-196" cy="-100" r="5" fill="{a2}"/><circle cx="-196" cy="20" r="5" fill="{a2}"/>
 <circle cx="196" cy="-100" r="5" fill="{a2}"/><circle cx="196" cy="20" r="5" fill="{a2}"/>
</g>
<g font-family="{FONT}" font-size="11" fill="#7d8798" text-anchor="middle">
 <text x="-255" y="-110">source 1840</text>
 <text x="-255" y="10">source 1822</text>
 <text x="258" y="-110">rights gate</text>
 <text x="258" y="10">span verified</text>
</g>
{chip(-230, -196, 240, "quoted spans · citations")}{chip(190, 170, 230, "0 unsupported claims")}"""


def m_bigdata_course(a1, a2):
    return f"""
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <rect x="-300" y="-140" width="180" height="120" rx="12" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-width="2.5"/>
 <path d="M-300 -90 h180 M-300 -40 h180 M-240 -140 v120 M-180 -140 v120" stroke="#3a4557" stroke-width="1.5"/>
 <rect x="40" y="-140" width="200" height="120" rx="12" fill="rgba(255,255,255,0.04)" stroke="{a1}" stroke-width="2.5"/>
 <rect x="-130" y="20" width="180" height="90" rx="12" fill="rgba(255,255,255,0.04)" stroke="{a2}" stroke-width="2.5"/>
 <rect x="110" y="20" width="180" height="90" rx="12" fill="rgba(255,255,255,0.04)" stroke="{a2}" stroke-width="2.5"/>
 <path d="M-120 -80 h160" stroke="{a2}" stroke-width="3" stroke-dasharray="6 8"/>
 <path d="M32 -86 l14 6 l-14 6" stroke="{a2}" stroke-width="3"/>
 <path d="M-40 65 h150" stroke="{a2}" stroke-width="3" stroke-dasharray="6 8"/>
 <path d="M102 59 l14 6 l-14 6" stroke="{a2}" stroke-width="3"/>
</g>
<g font-family="{FONT}" font-size="12" fill="#9aa4b5" text-anchor="middle">
 <text x="-210" y="-74">HDFS blocks</text>
 <text x="140" y="-74">MapReduce · YARN</text>
 <text x="-40" y="70">MongoDB</text>
 <text x="200" y="70">Redis</text>
</g>
{chip(-230, -196, 220, "22 chapters · 5 TPs")}{chip(190, 170, 250, "measured: 205 MB → 5.6 MB")}"""


VARIANTS = {
    "investment-intelligence": ("investment_intelligence", m_investment, "orange", "sourced · auditable"),
    "personal-agent-architecture": ("personal_agent_architecture", m_kernel, "cyan", "kernel · trust boundary"),
    "mini-vault": ("mini_vault", m_solana, "violet", "solana · anchor · learning"),
    "odysseus-reference": ("odysseus_reference", m_odysseus, "green", "self-hosted · open source", "credit · odysseus-dev · agpl"),
    "aegis-runtime": ("aegis_runtime", m_aegis, "rose", "intent · not built yet"),
    "maritime-edge-ai-intel-platform": ("maritime_edge_ai", m_maritime, "orange", "Sentinel-1 · SAR"),
    "notebooklm-local": ("local_notebooklm", m_local_rag, "violet", "private RAG workbench"),
    "ai-investment-agent": ("ledgerline", m_ledgerline, "orange", "research only · never trades"),
    "agentpacknest": ("agentpacknest", m_agentpack, "cyan", "portable agent environments"),
    "Mome": ("mome", m_mome, "orange", "4-wheel robot · ROS1 Gazebo"),
    "Mome_gen": ("mome_gen", m_momegen, "cyan", "URDF · xacro · nav stack"),
    "production-agent-systems": ("production_agent_systems", m_ledgerline, "cyan", "observable · resilient"),
    "evaluation-post-training": ("evaluation_post_training", m_mlops, "violet", "evals · held-out"),
    "inference-cost-optimization": ("inference_cost_optimization", m_ondevice, "orange", "routing · cost per task"),
    "oxo": ("oxo", m_oxo, "green", "inflation · morocco"),
    "jarvis-reference": ("jarvis", m_jarvis, "violet", "voice · desktop agent", "credit · eric tech · agpl"),
    "securite-systemes-ia": ("securite_systemes_ia", m_security, "rose", "trust zones · ai security"),
    "paranoid-agent": ("paranoid_agent", m_paranoid, "cyan", "privacy tiers · threat model"),
    "personal-grokbot": ("personal_grokbot", m_bots, "orange", "persistent bots · local kernel"),
    "industrial-anomaly-detection": ("industrial_anomaly_detection", m_anomaly, "rose", "normal-only · MVTec bottle"),
    "enterprise-data-agent": ("enterprise_data_agent", m_data_agent, "cyan", "evidence-first · closed capabilities"),
    "nyc-urban-mobility-intelligence": ("nyc_urban_mobility", m_nyc, "orange", "TLC · Hadoop · MongoDB · Redis"),
    "station-meteo-locale": ("station_meteo_locale", m_meteo, "green", "ESP32 · MQTT · forecast"),
    "art-context-engine": ("art_context_engine", m_subtext, "violet", "sourced · dated · conflict-aware"),
    "big-data-architecture-tps": ("big_data_architecture_tps", m_bigdata_course, "orange", "HDFS · MapReduce · MongoDB · Redis"),
}


BLOG_VARIANTS = {
    "hello-world": ("hello world", m_hello, "orange", "learn in public"),
    "why-i-build-in-public": ("building in public", m_buildpublic, "violet", "commit · ship · repeat"),
    "ant-doomscrolling-app-in-rust": ("field note · ant", m_ant, "orange", "break the doomscroll"),
    "mlops-superstore-transaction-profitability": ("field note · mlops", m_mlops, "cyan", "end-to-end mlops"),
    "darija-sentiment-analysis-500-tweets": ("field note · darija", m_darija, "violet", "500+ tweets"),
    "running-llms-on-device-without-the-cloud": ("field note · on-device", m_ondevice, "green", "100% offline"),
    "maritime-edge-ai-vessel-detection": ("field note · maritime", m_maritime, "cyan", "detecting ships"),
    "localnotebook-private-rag-with-mlops": ("field note · localnotebook", m_local_rag, "green", "private RAG · MLOps"),
    "ledgerline-ai-investment-agent-safety-by-design": ("field note · ledgerline", m_ledgerline, "rose", "cannot trade · by design"),
    "agentpacknest-portable-agent-environments": ("field note · agentpacknest", m_agentpack, "orange", "reproducible agents"),
    "mome-ros-mobile-robot-simulation": ("field note · mome", m_mome, "violet", "ROS1 · Gazebo · nav"),
    "ai-agent-workflows-2026": ("field note · agent workflows", m_workflow, "cyan", "verification first"),
    "ai-ml-design-patterns": ("field note · patterns", m_mlops, "violet", "production patterns"),
    "spec-driven-development-in-the-lab": ("field note · spec-driven", m_spec, "green", "spec → plan → tasks"),
    "binance-agent-os-research": ("field note · oauth", m_oauth, "orange", "the oauth wall"),
    "security-curriculum-for-ai-systems": ("field note · security", m_security, "rose", "attack what you build"),
    "paranoid-mode-what-a-gateway-can-hide": ("field note · paranoid mode", m_paranoid, "cyan", "what it cannot hide"),
    "oxo-inflation-morocco": ("field note · oxo", m_oxo, "green", "prices · inflation · morocco"),
    "industrial-anomaly-detection-mvtec": ("field note · anomaly detection", m_anomaly, "rose", "normal-only · sealed test"),
    "subtext-sourced-art-context-engine": ("field note · subtext", m_subtext, "violet", "sourced · dated · conflict-aware"),
}


def main():
    os.makedirs(OUT, exist_ok=True)
    for slug, spec in VARIANTS.items():
        title, fn, accent, tag = spec[0], spec[1], spec[2], spec[3]
        chip2 = spec[4] if len(spec) > 4 else "julius · selfdriven"
        svg = build(slug, title, fn, accent, chip1=tag, chip2=chip2)
        path = os.path.join(OUT, f"{slug}.svg")
        with open(path, "w") as f:
            f.write(svg)
        print(f"wrote {path}")
    for slug, (title, fn, accent, tag) in BLOG_VARIANTS.items():
        svg = build(slug, title, fn, accent, chip1=tag, chip2="field note · julius")
        path = os.path.join(OUT, f"{slug}.svg")
        with open(path, "w") as f:
            f.write(svg)
        print(f"wrote {path}")


if __name__ == "__main__":
    main()
