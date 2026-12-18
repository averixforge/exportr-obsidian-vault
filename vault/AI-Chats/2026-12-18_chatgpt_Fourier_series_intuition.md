---
title: "Fourier series intuition"
platform: chatgpt
url: "https://chatgpt.com/c/example-fourier-series"
exported_at: "2026-12-18T08:00:00Z"
tags:
  - ai-chat
  - math
  - signal-processing
---

# Fourier series intuition

> [!question] You
> Explain Fourier series and summarize convergence rates for classic waveforms.

> [!abstract] ChatGPT
> Any periodic function $f(x)$ of period $2\pi$ can be expressed as:
>
> $$
> f(x) = \frac{a_0}{2} + \sum_{n=1}^{\infty} \left(a_n \cos(nx) + b_n \sin(nx)\right)
> $$
>
> | Signal | Coefficient $b_n$ | Decay |
> | --- | --- | --- |
> | Square wave | $\frac{4}{n\pi}$ (odd $n$) | $O(1/n)$ |
> | Sawtooth | $\frac{2(-1)^{n+1}}{n}$ | $O(1/n)$ |
> | Triangle | $\frac{8(-1)^k}{\pi^2(2k+1)^2}$ | $O(1/n^2)$ |
>
> ```python
> import numpy as np
>
> def square_partial(x, N):
>     n = np.arange(1, N + 1, 2)
>     return (4 / np.pi) * (np.sin(np.outer(x, n)) / n).sum(axis=1)
> ```