---
title: "Transformer attention math"
platform: gemini
url: "https://gemini.google.com/app/example-attention-math"
exported_at: "2026-12-18T10:30:00Z"
tags:
  - ai-chat
  - research
  - ml
---

# Transformer attention math

> [!question] You
> Why do we divide the dot product by $\sqrt{d_k}$ in scaled dot-product attention?

> [!abstract] Gemini
> Without scaling, for independent unit-variance entries in $q$ and $k$, the dot product $q \cdot k$ has variance $d_k$. Dividing by $\sqrt{d_k}$ keeps the variance at $1$ so softmax does not saturate into tiny gradients:
>
> $$
> \mathrm{Attention}(Q, K, V) = \mathrm{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
> $$