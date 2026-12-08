---
title: "Punishing One Rare Token Makes the Whole Model More Certain"
excerpt: "A three-token walk through the policy-gradient update behind entropy collapse: why penalizing a rare token hands its probability to whichever token was already winning, why the runner-up loses too, and how top-p sampling keeps the loop from starting. With a live simulation to run alongside."
tags: ["Reinforcement Learning", "LLMs", "Interactive"]
draft: false
---

Few months ago, one day after watching Grant Sanderson's lecture on high dimensional spheres, I discovered his new initiative called /talent that I really loved and immediately 3B1B and Grant himself climbed up several steps in my personal heroes ladder/tier list, I mean, how awesome is that‽ It took me a couple of weeks to decide which challenge to take and finally I chose Cognition's one, started consuming almost all the papers related and relevant, data available about RLVR and Cognition's posts about their recent tuned models launch. That took me another couple of weeks of surfing between projects and going deep enough to feel comfortable submitting an entry.

The core idea behind the challenge is: Train a language model with reinforcement learning for long enough and its outputs get narrower. The same phrasings, the same openings, the same answer to every variation of a question. The usual name for it is entropy collapse: the model's probability distribution over the next token sharpens until one choice takes almost all of it.

The intuitive explanation is that the model gets rewarded for its favorite answers and doubles down on them. That's part of it, but the more surprising part is that **punishing** a bad answer has the same effect. Penalize one rare, off-track token, and the probability it gives up doesn't spread out evenly. It goes mostly to the token that was already winning.

I built [a live simulation of this](/entropy-collapse) as my entry to the Talent challenge. This post walks through the math it runs, small enough to check by hand. Open the simulation next to it if you want to watch each step happen.

## The setup: three tokens and a softmax

Take a model choosing between three tokens. It has a logit for each, x₁, x₂ and x₃, and turns them into probabilities with softmax:

```
pᵢ = exp(xᵢ) / (exp(x₁) + exp(x₂) + exp(x₃))
```

Start with x = [1.5, 0.5, -1.0]. That gives

```
p₁ = 0.690    p₂ = 0.254    p₃ = 0.057
```

x₁ is the favorite, x₂ a reasonable alternative, and x₃ the rare, off-track token. The entropy of this distribution, a measure of how spread out it is, is 1.11 bits out of a possible 1.58 (all three equal).

## What one penalty does

Now the model samples x₃, and the answer it leads to is bad: the trajectory earns a negative advantage Â. Policy gradient moves the logits along the gradient of log p₃, scaled by Â. For softmax that gradient has a clean form. Differentiating log pₖ with respect to each logit gives 1 for the sampled token and subtracts every token's probability:

```
∂ log pₖ / ∂xᵢ = 1[i = k] − pᵢ
```

For k = 3:

```
∇ log p₃ = [ −p₁,  −p₂,  1 − p₃ ] = [ −p₁,  −p₂,  p₁ + p₂ ]
```

The update is the learning rate η times Â times that gradient. Since Â is negative, every sign flips:

```
Δx₁ = η|Â| · p₁
Δx₂ = η|Â| · p₂
Δx₃ = −η|Â| · (p₁ + p₂)
```

x₃ goes down, as intended. But look at the other two: both go **up**, and each by an amount proportional to its own current probability.

## Proportional, not even

That proportionality is the whole story. With η|Â| = 0.4:

```
Δx₁ = 0.4 · 0.690 = +0.276
Δx₂ = 0.4 · 0.254 = +0.101
Δx₃ = −0.4 · 0.943 = −0.377
```

x₁ gains almost three times as much as x₂. The gap between them grows from 1.00 to 1.17 in logits, and since softmax turns logit gaps into probability ratios, p₁/p₂ grows from 2.7 to 3.2. After this one step:

```
p₁ = 0.740    p₂ = 0.229    p₃ = 0.032    entropy 0.97 bits
```

The update was "make x₃ less likely". What it did was make x₁ more dominant.

## Repeat it, and the runner-up loses too

Keep sampling x₃ and penalizing it. After five penalties, p₁ is 0.90. After ten:

```
p₁ = 0.981    p₂ = 0.019    p₃ ≈ 0    entropy 0.14 bits
```

The detail I find most striking is x₂. Its logit went up on every single one of those ten steps, yet its probability fell from 25% to 2%. Each penalty raised x₁ by more than it raised x₂, so the gap kept widening, and softmax only cares about gaps. x₂ was never penalized, and it lost almost everything anyway.

In a real model the same mechanism runs over a vocabulary of a hundred thousand tokens or more and many thousands of updates. Every time a rare token gets punished, the head of the distribution gets a little more of the mass, and the most likely token gets the most. Run that long enough and the distribution keeps sharpening: entropy collapse.

## Why top-p stops it

Top-p (nucleus) sampling only draws from the smallest set of tokens whose probabilities add up to a threshold p, renormalized. With p = 0.9 and the starting distribution above, x₁ and x₂ already cover 0.943, so x₃ falls outside the nucleus and can't be sampled.

If x₃ is never sampled, it never earns a penalty, and the update above never happens. In the simulation, turning top-p on stops the entropy line cold. That flat line is a simplification: the simulation only penalizes x₃ and gives no reward for the other two, so with x₃ excluded nothing moves at all. In real training, rewarded samples still push the distribution around. What top-p removes is this particular feedback loop, where thin, off-distribution tokens keep getting sampled, punished, and turned into extra mass for the leader.

## The catch: train on what you sampled

Doing this naively opens a new problem. The sampler drew from the renormalized nucleus, but a trainer that computes log-probabilities over the full vocabulary is scoring the sample under a different distribution than the one it came from. The gradient no longer matches what was actually sampled.

The fix is to keep the two in agreement: record which tokens were in the kept set at each step and apply the same mask, with the same renormalization, when computing the training log-probabilities. Then the trainer and the sampler are working with the same distribution.

## Try it

The [simulation](/entropy-collapse) runs exactly this update. Move the starting logits, change the penalty strength, sample one step at a time or auto-run forty, and turn top-p on halfway through to watch the entropy trend change. It's also in the [Research section](/#work) alongside the rest of my work.

Three tokens are enough to see it: punishing a rare token isn't a uniform reallocation, it's a proportional one, and proportional updates favor whoever is already ahead.
