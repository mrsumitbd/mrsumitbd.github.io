---
layout: page
title: Mechanistic Interpretability of Code LLMs
description: Why do code LLMs write failing code, and can that explanation repair it?
importance: 1
category: research
---

This project asks **why** open code LLMs write code that fails, and whether that explanation can be used to repair it. It is the core of my thesis proposal, presented at the **EASE 2026 Doctoral Symposium** ([DOI: 10.1145/3816483.3830358](https://doi.org/10.1145/3816483.3830358)).

### Setup
Five open 7 to 8B code LLMs (Qwen2.5-Coder, DeepSeek-Coder, CodeLlama, StarCoder2, Llama-3.1) generate code for 1,266 targets from Python repositories created after their training cutoff, collected with [SIEVE](/projects/sieve/). Each generation runs against the repository's own tests in an offline container. The models pass only 24.5 to 31.2% of 6,330 generations.

### Findings so far
* With tuned lenses and activation patching, wrong tokens settle 6 to 10% of depth later than correct ones, and corrective context enters late.
* A linear probe flags references to attributes that do not exist (AUROC 0.86 to 0.94).
* LoRA fine-tuning on all five models adds 0.9 to 1.5 points of pass rate with no measurable HumanEval/MBPP regression.
* Probe-triggered retrieval repaired 2 to 3 times more programs than it broke in a pre-registered study.

### Stack
Python, PyTorch, Hugging Face Transformers, PEFT (LoRA), vLLM, nnsight, Slurm on A100 GPUs
