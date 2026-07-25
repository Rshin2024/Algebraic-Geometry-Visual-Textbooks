# Reader model — what needs a tooltip and what doesn't

The target reader is **an extremely curious first-year university mathematics
major**: bright, motivated, willing to follow a long chain of definitions, but
who has *not yet taken* abstract algebra, topology, or analysis.

Everything in *The Rising Sea* that is above this line gets a
[nested tooltip](AUTHORING.md#concept-links). When in doubt, **write the
tooltip** — a redundant one costs a reader nothing (they never hover it),
a missing one stops them dead.

## Assumed known — do NOT wrap these in `<C>`

- High-school algebra; polynomials in one variable; the quadratic formula.
- Single- and multivariable calculus: limits, derivatives, integrals, partial
  derivatives, gradients, Taylor series, convergence of a power series.
- A first linear algebra course: vector spaces over a field (used concretely),
  bases, dimension, linear maps, matrices, determinant, rank, eigenvalues,
  kernel and image of a linear map.
- Sets, functions, injective / surjective / bijective, composition, preimage,
  Cartesian products, power sets, equivalence relations and equivalence classes,
  partial orders, countability.
- Proof technique: induction, contradiction, contrapositive, "well-defined",
  quantifiers.
- Elementary number theory: divisibility, primes, gcd, the Euclidean algorithm,
  unique factorisation in `Z`, modular arithmetic and `Z/n`.
- Complex numbers, including `C` being algebraically closed (as a fact).
- Analytic geometry in `R^2` / `R^3`: lines, conics, parametrised curves.
- Basic combinatorics: binomial coefficients, counting arguments.

## Assumed *not* known — wrap on first substantive use in each chapter

Everything else, including in particular:

- **Algebra**: group, ring, field, homomorphism, ideal, quotient ring, prime and
  maximal ideal, integral domain, UFD/PID, module, algebra over a ring,
  localisation, tensor product, Noetherian, field extension, Galois theory,
  finite/integral extensions, Nakayama, graded rings, DVRs, completion.
- **Topology**: topological space, open/closed, basis, continuity, compactness,
  connectedness, Hausdorff, closure, irreducibility, quasicompactness.
- **Category theory**: category, functor, natural transformation, universal
  property, (co)limit, adjoint, Yoneda, abelian category, exactness.
- **Homological algebra**: complex, (co)homology, exact sequence, derived
  functor, Ext/Tor, spectral sequence, injective/projective/flat.
- **Geometry / analysis background** the book leans on for intuition: manifold,
  tangent space, vector bundle, Riemann surface, genus, holomorphic function,
  sheaf, germ, stalk.
- **Everything scheme-theoretic**: `Spec`, `Proj`, scheme, morphism of schemes,
  quasicoherent sheaf, divisor, line bundle, cohomology of sheaves, flatness,
  smoothness, properness, blow-up, duality.

## Notation the reader will not recognise

Wrap the *first* occurrence of unfamiliar notation in a `<C>` too, e.g.
`\mathbb{A}^n_k`, `\mathcal{O}_X`, `\Gamma(U, \mathscr{F})`, `\varinjlim`,
`\otimes_A`, `\mathfrak{p}`, `f_*`, `f^*`, `\mathbb{P}^n`, `H^i(X, \mathscr{F})`.
