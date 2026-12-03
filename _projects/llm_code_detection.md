---
layout: page
title: Detecting LLM-Generated Code
description: How detectable is code from contemporary LLMs, at function and class level?
importance: 5
category: research
---

**Automatic Detection of LLM-Generated Code** ([arXiv: 2409.01382](https://arxiv.org/abs/2409.01382)) compares how detectable Python code from four LLMs (GPT-3.5, Claude 3 Haiku, Claude Haiku 4.5, GPT-OSS) is, using 14,485 functions and 11,913 classes from CodeSearchNet.

* Interpretable classifiers (CatBoost on 18 function-level and 39 class-level metrics) explain *why* code looks machine-generated.
* Granularity matters 8.6 times more than the choice of model, and function-level and class-level detection rely on different signals.
* A simple attack, stripping comments, sharply reduces detection for class-level GPT-OSS code.

### Stack
Python, CatBoost, scikit-learn, AutoSpearman, OpenAI and Anthropic APIs
