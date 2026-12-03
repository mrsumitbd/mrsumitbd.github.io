---
layout: page
title: AI Agent Code in Open Source
description: Does code written by AI coding agents survive after it is merged?
importance: 4
category: research
---

Coding agents such as GitHub Copilot, OpenAI Codex and Devin now open pull requests that get merged into real projects. This project studies what happens to that code afterwards.

* **Will It Survive?** ([arXiv: 2601.16809](https://arxiv.org/abs/2601.16809)) compares how long agent-authored and human-authored code lasts in open-source repositories, and why it gets modified.
* **Revisiting the Survival of Agent-Attributed Code** ([arXiv: 2611.21784](https://arxiv.org/abs/2611.21784)) shows that measurement choices can decide the verdict. Across 854,139 lines from 2,802 merged pull requests in 215 repositories, a specification curve of 88 survival analyses finds that for the fully autonomous agent Devin, the result depends on how the analysis is set up. It ends with a checklist for post-merge studies.
* LLM classifiers label why each commit modified agent or human code, and agree with human labels about as well as two humans agree with each other.

### Stack
Python, GitHub REST API, survival analysis (lifelines), LLM-based classification
