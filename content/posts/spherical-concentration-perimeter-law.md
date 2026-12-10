---
title: A Perimeter Law for the Plunge Region of Spherical Concentration Operators
date: '2026-12-09'
excerpt: For band-limited functions on the sphere, the boundary length of a mask determines the leading number of modes that are only partly concentrated inside it.
categories:
  - Preprints
---

**Preprint · Yilun Guan**

[Download the preprint (PDF)](/preprints/guan-2026-spherical-concentration-perimeter-law.pdf) · [Lean 4 formalization](https://github.com/guanyilun/SphereLib)

A mask on the sphere leaves some band-limited modes almost entirely inside the observed region and others almost entirely outside it. How many modes fall in between? Their concentration eigenvalues lie in the *plunge region* between 0 and 1.

For a fixed threshold $0 < \varepsilon < 1/2$, the paper proves that the number of eigenvalues between $\varepsilon$ and $1-\varepsilon$ is

$$
\frac{P}{\pi^3}\log\!\left(\frac{1-\varepsilon}{\varepsilon}\right)L\log L + o(L\log L),
$$

where $L$ is the band limit and $P$ is the boundary length. The result covers spherical caps, zones, and more general regions under geometric conditions verified for examples including geodesic polygons and domains with $C^2$ boundaries. The principal counting theorems have machine-checked proofs in Lean 4.

At the next order, the shape matters. A hemisphere and two antipodal caps can have the same total boundary length and different order-$L$ terms in the number variance.
