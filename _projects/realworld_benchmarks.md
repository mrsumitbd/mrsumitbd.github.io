---
layout: page
title: Real-World Code Generation Benchmarks
description: RealClassEval and OpenClassGen, testing LLMs on real classes instead of synthetic tasks.
importance: 2
category: research
---

Most code generation benchmarks are synthetic. This project tests LLMs on real code from open-source repositories.

### RealClassEval
Published in **Empirical Software Engineering** ([DOI: 10.1007/s10664-026-10980-7](https://doi.org/10.1007/s10664-026-10980-7)). 400 real-world Python classes, split into code seen and unseen by each model before its training cutoff. Seven state-of-the-art LLMs reach 84 to 89% correctness on the synthetic ClassEval benchmark but only 25 to 34% on real classes, with little difference between seen and unseen code. Docstrings add 1 to 3% and retrieval adds 4 to 7%.

### OpenClassGen
Published at **EASE 2026** ([DOI: 10.1145/3816483.3816547](https://doi.org/10.1145/3816483.3816547)). A corpus of 324,843 real-world Python classes from 2,970 GitHub repositories, each with 27 structural and stylometric metrics, released on [Hugging Face](https://huggingface.co/datasets/mrahman2025/OpenClassGen).

### Stack
Python, tree-sitter, Pynguin, CodeBERT, GraphCodeBERT, Hugging Face Datasets, Slurm
