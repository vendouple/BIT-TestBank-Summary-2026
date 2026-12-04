# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/vanilla JS that opens straight from disk (file://) with no build step or server. Question data ships as `data/*.js` files that set `window.QBANK`, and the study notes ship as one file per module in `assets/notes/<module>.js` (`assets/notes.js` holds only the home-page icons and taglines).

## Users

One university student at BIT, taking an introductory computing / AI course taught through the "Learning Center". They study at a laptop in long desk sessions of an hour or more, alternating between reading notes and grinding practice questions before the exam. They start from zero on many topics.

## Product Purpose

It merges every team's posted test bank (21 teams) into one deduplicated set of 1,510 questions (Stage 2 plus the Stage 3 final banks, merged 4 Dec 2026), sorted into 9 topic modules. Each module has beginner-first study notes, so the student can learn a topic and test themselves in one place. Success means the student walks into the exam having covered every module and fixed the questions they kept getting wrong.

## Positioning

This is not a generic quiz app: it is the whole class's collective test bank, with duplicates removed, and every question carries which team(s) it came from. The notes are condensed from that same material for a complete beginner.

## Operating Context

- Laptop, long sessions, desk.
- The loop: read a module's notes → practice its questions → review mistakes → mixed exam across modules → search for a half-remembered question.
- Question types: true/false, single- and multi-answer multiple choice, and short answer (self-marked).

## Capabilities and Constraints

- 9 modules: Hardware, Networks, Software, Algorithms, Data Structures, Symbolic AI, Connectionist AI, Behaviorist AI, AI Overview.
- Progress lives in the browser's localStorage only; keys `tbp-*` must keep working so existing progress isn't lost.
- Features can be reorganised if that makes studying better (confirmed by the user); the learning content and question data are fixed.
- It works offline, with no external requests required to function.

## Evidence on Hand

- `data/*.js`: the real questions with answers, explanations and source teams.
- `assets/notes/<module>.js`: the beginner notes per module (sections with worked examples and self-checks, common traps, glossary). Each module's sections must stay in the same order as its themes in `data/meta.js`.
- There are no logos, brand assets or testimonials, and none should be invented.

## Product Principles

1. Reading comes first: notes must be comfortable for an hour of continuous reading.
2. Practice is focused: one question, an immediate verdict, an explanation, and the next question, with no clutter.
3. Mistakes are the curriculum: wrong answers are surfaced and revisited.
4. Honest about the source: each question shows which teams contributed it.
