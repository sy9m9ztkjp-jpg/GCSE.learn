from kb import write
M = "alevel-maths"
def k(t, summary, secs, terms, qs): write(M, t, summary, secs, terms, qs)
k("proof", "Proof shows a statement is always true. A-level uses proof by deduction, exhaustion, counter-example and (Year 2) contradiction.",
 [("Methods", ["Deduction: start from known facts and argue logically, e.g. let n be an integer, write odd numbers as 2n + 1.", "Exhaustion: check every possible case.", "Counter-example: one example disproves a statement.", "Contradiction: assume the opposite and reach something impossible, e.g. √2 is irrational; there are infinitely many primes."])],
 [("Proof by deduction", "Reaching a conclusion by logical steps from known facts."), ("Proof by exhaustion", "Proving a result by checking every possible case."), ("Counter-example", "A single example that shows a statement is false."), ("Proof by contradiction", "Assuming a statement is false and showing this leads to a contradiction.")],
 [(1, 1, "Give a counter-example to show that 'n² + n + 41 is always prime' is false.", ["n = 41 (41² + 41 + 41 = 41 × 43) or n = 40."]),
  (2, 3, "Prove that the sum of any three consecutive integers is a multiple of 3.", ["Let the integers be n, n + 1, n + 2.", "Sum = 3n + 3.", "= 3(n + 1), which is a multiple of 3."]),
  (3, 5, "Prove by contradiction that √2 is irrational.", ["Assume √2 = a/b in lowest terms.", "2b² = a², so a² is even and a is even.", "Write a = 2c: 2b² = 4c², so b² = 2c² and b is even.", "a and b both even contradicts lowest terms.", "So √2 is irrational."])])
k("algebra-and-functions", "Covers indices and surds, quadratics and the discriminant, inequalities, polynomials and the factor theorem, partial fractions, modulus, composite and inverse functions, and transformations of graphs.",
 [("Key results", ["Discriminant b² − 4ac: > 0 two real roots, = 0 one repeated root, < 0 no real roots.", "Factor theorem: if f(a) = 0 then (x − a) is a factor.", "Partial fractions split rational expressions into simpler fractions.", "Composite fg(x) means apply g first; the inverse f⁻¹ reflects the graph in y = x.", "Transformations: y = f(x + a) shifts left a; y = af(x) stretches vertically by factor a; y = f(ax) stretches horizontally by factor 1/a."])],
 [("Discriminant", "b² − 4ac, which shows how many real roots a quadratic has."), ("Factor theorem", "If f(a) = 0, then (x − a) is a factor of f(x)."), ("Domain", "The set of possible inputs of a function."), ("Range", "The set of possible outputs of a function."), ("Inverse function", "A function that reverses the effect of another function.")],
 [(1, 1, "Find the discriminant of x² + 4x + 7.", ["16 − 28 = −12."]),
  (2, 2, "Show that (x − 2) is a factor of x³ − 3x² + 4.", ["f(2) = 8 − 12 + 4", "= 0, so (x − 2) is a factor."]),
  (2, 3, "f(x) = 2x + 3 and g(x) = x². Find fg(x) and gf(x).", ["fg(x) = 2x² + 3.", "gf(x) = (2x + 3)².", "= 4x² + 12x + 9."]),
  (3, 4, "Find the range of values of k for which x² + kx + 9 = 0 has no real roots.", ["No real roots: b² − 4ac < 0.", "k² − 36 < 0.", "k² < 36.", "−6 < k < 6."])])
k("coordinate-geometry", "Straight lines, circles and parametric equations.",
 [("Key results", ["y − y₁ = m(x − x₁); perpendicular gradients multiply to −1.", "Circle: (x − a)² + (y − b)² = r² with centre (a, b) and radius r.", "A tangent is perpendicular to the radius; the perpendicular bisector of a chord passes through the centre.", "Parametric equations x = f(t), y = g(t) can be converted to Cartesian form."])],
 [("Gradient", "The rate of change of y with respect to x for a line."), ("Tangent", "A line that touches a curve at one point."), ("Chord", "A straight line joining two points on a circle."), ("Parametric equations", "Equations giving x and y in terms of a third variable, the parameter.")],
 [(1, 2, "Find the centre and radius of (x − 3)² + (y + 1)² = 25.", ["Centre (3, −1).", "Radius 5."]),
  (2, 3, "Find the equation of the line through (2, 5) perpendicular to y = 4x − 1.", ["Gradient −1/4.", "y − 5 = −¼(x − 2).", "y = −¼x + 5.5 (or x + 4y − 22 = 0)."]),
  (3, 4, "Write x² + y² − 6x + 4y − 12 = 0 in the form (x − a)² + (y − b)² = r².", ["(x − 3)² − 9 + (y + 2)² − 4 − 12 = 0.", "(x − 3)² + (y + 2)² = 25.", "Centre (3, −2).", "Radius 5."])])
k("sequences-and-series", "Binomial expansion, arithmetic and geometric sequences and series, sigma notation and recurrence relations.",
 [("Key results", ["Arithmetic: uₙ = a + (n − 1)d; Sₙ = n/2 (2a + (n − 1)d).", "Geometric: uₙ = arⁿ⁻¹; Sₙ = a(1 − rⁿ)/(1 − r); S∞ = a/(1 − r) for |r| < 1.", "Binomial: (a + b)ⁿ uses nCr coefficients; (1 + x)ⁿ for any rational n is valid for |x| < 1."])],
 [("Arithmetic sequence", "A sequence with a common difference."), ("Geometric sequence", "A sequence with a common ratio."), ("Sum to infinity", "The limit of the sum of a convergent geometric series, a/(1 − r)."), ("Convergent", "A series whose sum approaches a finite limit.")],
 [(1, 1, "Find the 10th term of 3, 7, 11, …", ["39."]),
  (2, 2, "Find the sum to infinity of 8 + 4 + 2 + …", ["a = 8, r = ½.", "S∞ = 8 ÷ ½ = 16."]),
  (2, 3, "Find the first three terms of (1 + 2x)⁵ in ascending powers of x.", ["1", "+ 10x", "+ 40x²"]),
  (3, 4, "An arithmetic series has first term 5 and sum of the first 20 terms 1,050. Find the common difference.", ["1,050 = 10(10 + 19d).", "105 = 10 + 19d.", "19d = 95.", "d = 5."])])
k("trigonometry", "Sine and cosine rules, radians, arc length and sector area, identities, small angle approximations, reciprocal and inverse functions, compound and double angle formulae, R cos(θ − α).",
 [("Key results", ["Radians: π = 180°; arc length s = rθ; sector area = ½r²θ.", "sin²θ + cos²θ = 1; tanθ = sinθ/cosθ; 1 + tan²θ = sec²θ.", "sin 2A = 2 sinA cosA; cos 2A = cos²A − sin²A.", "Small angles: sinθ ≈ θ, cosθ ≈ 1 − θ²/2, tanθ ≈ θ.", "a sinθ + b cosθ = R sin(θ + α) with R = √(a² + b²)."])],
 [("Radian", "The angle subtended at the centre of a circle by an arc equal in length to the radius."), ("Identity", "An equation true for all values of the variable."), ("Secant", "sec θ = 1/cos θ."), ("Principal value", "The value an inverse trig function returns, within its restricted range.")],
 [(1, 1, "Convert 60° to radians.", ["π/3."]),
  (2, 2, "Find the arc length of a sector with radius 5 cm and angle 1.2 radians.", ["s = 5 × 1.2.", "6 cm."]),
  (2, 4, "Solve 2sin²x − sin x − 1 = 0 for 0 ≤ x < 360°.", ["(2 sin x + 1)(sin x − 1) = 0.", "sin x = 1 gives x = 90°.", "sin x = −½ gives x = 210°.", "x = 330°."]),
  (3, 4, "Express 3 sin θ + 4 cos θ in the form R sin(θ + α), 0 < α < 90°.", ["R = √(9 + 16) = 5.", "R cos α = 3, R sin α = 4.", "tan α = 4/3.", "α = 53.1°, so 5 sin(θ + 53.1°)."])])
k("exponentials-and-logarithms", "Exponential functions, the natural logarithm, laws of logs, solving equations and modelling growth and decay, including using logs to linearise data.",
 [("Key results", ["log a + log b = log ab; log a − log b = log(a/b); n log a = log aⁿ.", "y = eˣ has gradient eˣ; ln is the inverse of eˣ.", "Exponential growth and decay models: N = N₀e^(kt).", "If y = axⁿ then log y = log a + n log x (straight line). If y = abˣ then log y = log a + x log b."])],
 [("Logarithm", "The power to which a base must be raised to give a number."), ("Natural logarithm", "The logarithm to base e, written ln."), ("Exponential growth", "Growth where the rate of increase is proportional to the current amount.")],
 [(1, 1, "Write log₂ 8 as a number.", ["3."]),
  (2, 2, "Solve 3ˣ = 20, giving x to 3 significant figures.", ["x = log 20 / log 3.", "x = 2.73."]),
  (2, 3, "Solve ln(x + 3) − ln x = ln 4.", ["ln((x + 3)/x) = ln 4.", "x + 3 = 4x.", "x = 1."]),
  (3, 4, "A population is modelled by P = 200e^(0.03t). Find when it first exceeds 500.", ["500 = 200e^(0.03t).", "e^(0.03t) = 2.5.", "0.03t = ln 2.5.", "t = 30.5, so after 31 years."])])
k("differentiation", "Differentiation finds rates of change and gradients: from first principles, standard derivatives, the chain, product and quotient rules, stationary points, implicit and parametric differentiation, and connected rates of change.",
 [("Key results", ["d/dx(xⁿ) = nxⁿ⁻¹; d/dx(eᵏˣ) = keᵏˣ; d/dx(ln x) = 1/x; d/dx(sin x) = cos x; d/dx(cos x) = −sin x.", "Chain rule: dy/dx = dy/du × du/dx. Product rule: (uv)' = u'v + uv'. Quotient rule: (u/v)' = (u'v − uv')/v².", "Stationary points: dy/dx = 0; second derivative < 0 maximum, > 0 minimum.", "Points of inflection: the second derivative changes sign."])],
 [("Derivative", "The rate of change of a function; the gradient of its graph."), ("Stationary point", "A point where the gradient is zero."), ("Chain rule", "The rule for differentiating a function of a function."), ("Point of inflection", "A point where the curve changes from concave to convex.")],
 [(1, 1, "Differentiate y = 4x³ − 2x.", ["dy/dx = 12x² − 2."]),
  (2, 2, "Differentiate y = (3x + 1)⁵.", ["Chain rule: 5(3x + 1)⁴ × 3.", "15(3x + 1)⁴."]),
  (2, 3, "Find the stationary point of y = x² − 6x + 2 and state its nature.", ["dy/dx = 2x − 6 = 0, x = 3.", "y = −7, so (3, −7).", "d²y/dx² = 2 > 0, so a minimum."]),
  (3, 3, "Differentiate y = x²eˣ.", ["Product rule: u = x², v = eˣ.", "dy/dx = 2xeˣ + x²eˣ.", "= xeˣ(2 + x)."])])
k("integration", "Integration reverses differentiation and finds areas: standard integrals, definite integrals, substitution, by parts, partial fractions, area between curves, and solving differential equations.",
 [("Key results", ["∫xⁿ dx = xⁿ⁺¹/(n + 1) + c (n ≠ −1); ∫1/x dx = ln|x| + c; ∫eᵏˣ dx = eᵏˣ/k + c.", "Definite integrals give the area under a curve (areas below the x-axis are negative).", "By parts: ∫u dv/dx dx = uv − ∫v du/dx dx.", "Separable differential equations: separate variables and integrate both sides.", "Trapezium rule estimates definite integrals."])],
 [("Integral", "The result of integrating: an antiderivative or an area."), ("Constant of integration", "The arbitrary constant c added to an indefinite integral."), ("Definite integral", "An integral with limits, giving a number."), ("Integration by parts", "A method for integrating products of functions.")],
 [(1, 1, "Integrate 6x² + 4.", ["2x³ + 4x + c."]),
  (2, 2, "Evaluate ∫ from 1 to 3 of 2x dx.", ["[x²] from 1 to 3.", "9 − 1 = 8."]),
  (2, 3, "Find ∫ x eˣ dx.", ["By parts: u = x, dv/dx = eˣ.", "x eˣ − ∫eˣ dx.", "x eˣ − eˣ + c."]),
  (3, 4, "Solve dy/dx = 2xy given y = 3 when x = 0.", ["∫ 1/y dy = ∫ 2x dx.", "ln y = x² + c.", "ln 3 = c.", "y = 3e^(x²)."])])
k("numerical-methods", "Numerical methods find approximate solutions when exact ones are hard: locating roots by change of sign, iteration, Newton-Raphson and the trapezium rule.",
 [("Key ideas", ["A change of sign in f(x) over an interval shows a root (if f is continuous).", "Iteration xₙ₊₁ = g(xₙ) converges in a staircase or cobweb pattern, or diverges.", "Newton-Raphson: xₙ₊₁ = xₙ − f(xₙ)/f'(xₙ); fails if f'(xₙ) is near 0.", "Trapezium rule: h/2 [y₀ + yₙ + 2(y₁ + … + yₙ₋₁)]."])],
 [("Iteration", "Repeatedly applying a formula to get closer to a solution."), ("Newton-Raphson method", "A method using tangents to find successively better approximations to a root."), ("Change of sign", "When f(a) and f(b) have opposite signs, suggesting a root between a and b.")],
 [(1, 2, "Show that x³ − x − 1 = 0 has a root between 1 and 2.", ["f(1) = −1 and f(2) = 5.", "Change of sign and f is continuous, so a root lies between 1 and 2."]),
  (2, 3, "Use Newton-Raphson once with x₀ = 1.5 on f(x) = x² − 2.", ["f'(x) = 2x.", "x₁ = 1.5 − (0.25 ÷ 3).", "x₁ = 1.4167."])])
k("vectors", "Vectors in two and three dimensions: magnitude, direction, position vectors, and using vectors to solve geometric problems.",
 [("Key results", ["Magnitude of ai + bj + ck is √(a² + b² + c²).", "Unit vector = vector ÷ its magnitude.", "AB = OB − OA.", "Parallel vectors are scalar multiples."])],
 [("Position vector", "A vector giving the position of a point relative to the origin."), ("Unit vector", "A vector with magnitude 1."), ("Magnitude", "The length of a vector.")],
 [(1, 1, "Find the magnitude of 3i − 4j.", ["5."]),
  (2, 2, "A = (1, 2, 3) and B = (4, 6, 3). Find the distance AB.", ["AB = 3i + 4j + 0k.", "|AB| = 5."])])
k("statistical-sampling-and-data", "Sampling methods, the large data set, measures of location and spread, data presentation, correlation and regression, and cleaning data.",
 [("Key ideas", ["Sampling: simple random, systematic, stratified, quota, opportunity.", "Mean, median, mode; variance and standard deviation; interquartile range.", "Outliers: more than 1.5 × IQR beyond the quartiles (or 2 SDs from the mean).", "Box plots, histograms (area ∝ frequency), cumulative frequency graphs.", "Correlation is not causation; interpolation is more reliable than extrapolation."])],
 [("Population", "The whole set of items of interest."), ("Sample", "A subset of the population."), ("Standard deviation", "A measure of spread: the square root of the variance."), ("Outlier", "A value that is very different from the rest of the data."), ("Stratified sampling", "Sampling each group in proportion to its size in the population.")],
 [(1, 1, "Give one advantage of stratified sampling.", ["It reflects the population structure / is representative of each group."]),
  (2, 2, "For data with Σx = 50, Σx² = 290 and n = 10, find the mean and standard deviation.", ["Mean = 5.", "SD = √(290/10 − 25) = 2."])])
k("probability-and-distributions", "Probability, Venn and tree diagrams, conditional probability, and the binomial and normal distributions.",
 [("Key results", ["P(A ∪ B) = P(A) + P(B) − P(A ∩ B); P(A | B) = P(A ∩ B)/P(B).", "Independent: P(A ∩ B) = P(A)P(B).", "Binomial B(n, p): fixed trials, two outcomes, constant p, independent.", "Normal N(μ, σ²): symmetrical bell curve; standardise with Z = (X − μ)/σ.", "Normal approximation to the binomial when np and n(1 − p) are large (with continuity correction)."])],
 [("Conditional probability", "The probability of an event given that another has happened."), ("Binomial distribution", "The distribution of the number of successes in a fixed number of independent trials."), ("Normal distribution", "A continuous, symmetrical, bell-shaped distribution."), ("Mutually exclusive", "Events that can't happen together.")],
 [(1, 1, "X ~ B(10, 0.5). Find E(X).", ["5."]),
  (2, 2, "P(A) = 0.4, P(B) = 0.5, P(A ∩ B) = 0.2. Are A and B independent?", ["P(A)P(B) = 0.2.", "Equals P(A ∩ B), so independent."]),
  (3, 3, "X ~ N(50, 16). Find P(X > 58).", ["Z = (58 − 50)/4 = 2.", "P(Z > 2) = 1 − 0.9772.", "= 0.0228."])])
k("hypothesis-testing", "Hypothesis tests decide whether data give evidence against a null hypothesis: binomial tests, tests for the mean of a normal distribution, and tests for correlation.",
 [("Method", ["State H₀ and H₁ (one- or two-tailed) with the parameter.", "Choose the significance level.", "Find the probability of the observed result or worse (p-value), or the critical region.", "Compare and conclude in context, never 'prove'."])],
 [("Null hypothesis", "The assumption that nothing has changed, tested against the data."), ("Significance level", "The probability of rejecting H₀ when it is true."), ("Critical region", "The values of the test statistic that lead to rejecting H₀."), ("p-value", "The probability of a result at least as extreme as the one observed, if H₀ is true.")],
 [(2, 2, "A coin is thought to be biased towards heads. Write suitable hypotheses for p, the probability of heads.", ["H₀: p = 0.5.", "H₁: p > 0.5."]),
  (3, 4, "In 20 throws there are 15 heads. P(X ≥ 15 | p = 0.5) = 0.0207. Test at the 5% level.", ["0.0207 < 0.05.", "Reject H₀.", "Significant evidence at the 5% level", "that the coin is biased towards heads."])])
k("kinematics", "Motion in a straight line and in two dimensions: displacement, velocity and acceleration, SUVAT equations, graphs, calculus methods and projectiles.",
 [("Key results", ["SUVAT (constant acceleration): v = u + at; s = ut + ½at²; v² = u² + 2as; s = ½(u + v)t.", "Velocity is the gradient of displacement-time; displacement is the area under velocity-time.", "Variable acceleration: v = ds/dt, a = dv/dt; integrate to go the other way.", "Projectiles: horizontal velocity constant, vertical acceleration g downwards."])],
 [("Displacement", "Distance in a given direction from a fixed point."), ("Velocity", "Rate of change of displacement."), ("Acceleration", "Rate of change of velocity."), ("Projectile", "An object moving under gravity alone after being launched.")],
 [(1, 1, "A car accelerates from rest at 2 m/s² for 5 s. Find its final speed.", ["10 m/s."]),
  (2, 2, "A stone is dropped from 20 m. How long does it take to hit the ground? (g = 9.8)", ["20 = ½ × 9.8t².", "t = 2.02 s."]),
  (3, 3, "A particle has velocity v = 3t² − 4t. Find its displacement between t = 0 and t = 2.", ["s = ∫(3t² − 4t) dt.", "= [t³ − 2t²] from 0 to 2.", "= 0 m."])])
k("forces-and-newtons-laws", "Forces, resolving, equilibrium, Newton's laws, friction (F ≤ μR), connected particles and pulleys.",
 [("Key ideas", ["Newton's second law: resultant force = ma.", "Resolve forces into perpendicular components.", "Friction F ≤ μR; limiting equilibrium when F = μR.", "Connected particles: same acceleration; tension acts on both."])],
 [("Resultant force", "The single force equivalent to all the forces acting."), ("Equilibrium", "When the resultant force is zero."), ("Coefficient of friction", "μ, relating maximum friction to the normal reaction."), ("Tension", "The pulling force in a string or rope.")],
 [(1, 1, "A 4 kg mass has resultant force 12 N. Find its acceleration.", ["3 m/s²."]),
  (2, 3, "A 5 kg box is pulled along rough ground (μ = 0.2) by a horizontal 20 N force. Find its acceleration. (g = 9.8)", ["Friction = 0.2 × 49 = 9.8 N.", "Resultant = 10.2 N.", "a = 2.04 m/s²."])])
k("moments", "A moment is the turning effect of a force about a point. In equilibrium, the resultant force is zero and clockwise moments equal anticlockwise moments.",
 [("Key ideas", ["Moment = force × perpendicular distance from the pivot.", "Uniform rod: weight acts at the centre.", "On the point of tipping, the reaction at the other support is zero."])],
 [("Moment", "The turning effect of a force about a point."), ("Uniform", "Having its mass evenly spread, so its weight acts at the centre."), ("Centre of mass", "The point where the weight of an object can be taken to act.")],
 [(2, 3, "A uniform 4 m rod of weight 60 N rests on supports at its ends. A 40 N load is 1 m from end A. Find the reaction at B.", ["Moments about A: R_B × 4 = 60 × 2 + 40 × 1.", "R_B × 4 = 160.", "R_B = 40 N."])])

FM = "alevel-further-maths"
def f(t, summary, secs, terms, qs): write(FM, t, summary, secs, terms, qs)
f("complex-numbers", "Complex numbers extend the real numbers using i, where i² = −1. They can be written in Cartesian, modulus-argument and exponential forms, and shown on an Argand diagram.",
 [("Key results", ["z = x + iy; conjugate z* = x − iy; roots of real polynomials come in conjugate pairs.", "Modulus |z| = √(x² + y²); argument arg z is the angle with the positive real axis.", "z = r(cos θ + i sin θ) = re^(iθ); multiply by multiplying moduli and adding arguments.", "De Moivre: (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ; nth roots of unity."])],
 [("Complex conjugate", "x − iy for z = x + iy."), ("Modulus", "The distance of z from the origin on an Argand diagram."), ("Argument", "The angle z makes with the positive real axis."), ("Argand diagram", "A plane representing complex numbers as points.")],
 [(1, 1, "Simplify (2 + 3i)(1 − i).", ["5 + i."]), (2, 2, "Find the modulus and argument of 1 + i√3.", ["Modulus 2.", "Argument π/3."]), (3, 3, "Solve z³ = 1.", ["z = 1.", "z = e^(2πi/3).", "z = e^(−2πi/3)."])])
f("matrices", "Matrices represent linear transformations. You need to multiply matrices, find determinants and inverses, and use matrices to solve simultaneous equations and describe transformations.",
 [("Key results", ["Matrix multiplication is not commutative.", "det of (a b; c d) = ad − bc; it gives the area scale factor.", "Inverse of a 2 × 2: (1/det)(d −b; −c a).", "Invariant points and lines; (AB)⁻¹ = B⁻¹A⁻¹."])],
 [("Determinant", "A number from a square matrix that gives the scale factor of area or volume."), ("Singular matrix", "A matrix with determinant zero, which has no inverse."), ("Identity matrix", "The matrix that leaves other matrices unchanged when multiplied.")],
 [(1, 1, "Find the determinant of (3 1; 2 4).", ["10."]), (2, 2, "Find the inverse of (2 1; 5 3).", ["det = 1.", "(3 −1; −5 2)."])])
f("proof-by-induction", "Proof by induction proves results for all positive integers: show the base case, assume true for n = k, prove true for n = k + 1, then conclude.",
 [("Method", ["Basis: show true for n = 1.", "Assumption: assume true for n = k.", "Inductive step: show it follows for n = k + 1.", "Conclusion: true for n = 1, and if true for k then true for k + 1, so true for all positive integers."])],
 [("Proof by induction", "A method of proving a statement for all positive integers using a base case and an inductive step."), ("Inductive step", "Showing that if the statement is true for k, it is true for k + 1.")],
 [(3, 5, "Prove by induction that Σ r (r = 1 to n) = n(n + 1)/2.", ["n = 1: 1 = 1.", "Assume true for n = k.", "Sum to k + 1 = k(k + 1)/2 + (k + 1).", "= (k + 1)(k + 2)/2.", "Conclusion stated."])])
f("further-algebra-and-series", "Roots of polynomials, summing series using standard formulae and the method of differences, and Maclaurin series.",
 [("Key results", ["For ax² + bx + c: α + β = −b/a, αβ = c/a.", "Σr = n(n + 1)/2; Σr² = n(n + 1)(2n + 1)/6; Σr³ = n²(n + 1)²/4.", "Maclaurin: f(x) = f(0) + f'(0)x + f''(0)x²/2! + …"])],
 [("Maclaurin series", "An expansion of a function as an infinite series in powers of x."), ("Method of differences", "Summing a series by writing terms as differences that cancel.")],
 [(2, 2, "The roots of x² − 5x + 3 = 0 are α and β. Find α² + β².", ["(α + β)² − 2αβ.", "25 − 6 = 19."])])
f("further-calculus", "Volumes of revolution, improper integrals, mean values, inverse trig integrals and differentiating inverse functions.",
 [("Key results", ["Volume about the x-axis: V = π∫y² dx.", "Improper integrals: replace the infinite limit with a variable and take the limit.", "∫1/(1 + x²) dx = arctan x + c."])],
 [("Volume of revolution", "The volume formed by rotating a region about an axis."), ("Improper integral", "An integral with an infinite limit or an undefined point.")],
 [(2, 2, "Find the volume formed when y = x, 0 ≤ x ≤ 3, is rotated 360° about the x-axis.", ["V = π∫x² dx from 0 to 3.", "= 9π."])])
f("polar-coordinates", "Polar coordinates (r, θ) describe points by distance and angle. You sketch polar curves and find the areas they enclose.",
 [("Key results", ["x = r cos θ, y = r sin θ, r² = x² + y².", "Area = ½∫r² dθ."])],
 [("Polar coordinates", "Coordinates giving a point's distance r from the pole and angle θ from the initial line.")],
 [(2, 2, "Convert the Cartesian point (1, 1) to polar coordinates.", ["r = √2.", "θ = π/4."])])
f("hyperbolic-functions", "Hyperbolic functions sinh, cosh and tanh are defined using exponentials and have identities similar to trig functions.",
 [("Key results", ["sinh x = (eˣ − e⁻ˣ)/2; cosh x = (eˣ + e⁻ˣ)/2.", "cosh²x − sinh²x = 1.", "arsinh x = ln(x + √(x² + 1))."])],
 [("Hyperbolic sine", "sinh x = (eˣ − e⁻ˣ)/2."), ("Hyperbolic cosine", "cosh x = (eˣ + e⁻ˣ)/2.")],
 [(2, 2, "Show that cosh²x − sinh²x = 1.", ["Expand using the exponential definitions.", "(e²ˣ + 2 + e⁻²ˣ − e²ˣ + 2 − e⁻²ˣ)/4 = 1."])])
f("differential-equations", "First-order equations using integrating factors, and second-order linear equations with constant coefficients, used to model motion and growth, including simple harmonic motion.",
 [("Key results", ["dy/dx + P(x)y = Q(x): integrating factor e^(∫P dx).", "ay'' + by' + cy = 0: auxiliary equation am² + bm + c = 0.", "Complementary function plus particular integral gives the general solution.", "SHM: ẍ = −ω²x."])],
 [("Integrating factor", "A function used to solve first-order linear differential equations."), ("Auxiliary equation", "The quadratic used to solve second-order linear differential equations."), ("Simple harmonic motion", "Motion where acceleration is proportional to displacement and directed towards the centre.")],
 [(3, 3, "Solve y'' − 5y' + 6y = 0.", ["m² − 5m + 6 = 0.", "m = 2 or 3.", "y = Ae²ˣ + Be³ˣ."])])
f("further-mechanics", "Work, energy and power, impulse and momentum, elastic collisions, circular motion and centres of mass.",
 [("Key results", ["Work done = force × distance; power = force × velocity.", "Impulse = change in momentum; Newton's law of restitution e = speed of separation ÷ speed of approach.", "Circular motion: a = v²/r = rω².", "Hooke's law: T = λx/l; elastic potential energy λx²/(2l)."])],
 [("Impulse", "Force × time, equal to the change in momentum."), ("Coefficient of restitution", "The ratio of separation speed to approach speed in a collision."), ("Angular speed", "The rate of change of angle, ω.")],
 [(2, 2, "A 2 kg ball moving at 3 m/s hits a wall and rebounds at 2 m/s. Find the impulse.", ["Change in momentum = 2(2 − (−3)).", "10 Ns."])])
f("further-statistics", "Discrete and continuous random variables, Poisson and geometric distributions, chi-squared tests and confidence intervals.",
 [("Key results", ["Poisson Po(λ): mean = variance = λ, for events at a constant average rate.", "E(aX + b) = aE(X) + b; Var(aX + b) = a²Var(X).", "Chi-squared tests for goodness of fit and independence: Σ(O − E)²/E."])],
 [("Poisson distribution", "A distribution for the number of events in a fixed interval at a constant average rate."), ("Expected value", "The mean of a random variable."), ("Chi-squared test", "A test comparing observed and expected frequencies.")],
 [(2, 2, "X ~ Po(3). Find P(X = 0).", ["e⁻³.", "= 0.0498."])])
f("decision-maths", "Algorithms on graphs and networks: sorting, bin packing, minimum spanning trees (Kruskal, Prim), Dijkstra's shortest path, route inspection, critical path analysis and linear programming.",
 [("Key ideas", ["Kruskal: add the shortest edge that doesn't make a cycle.", "Prim: grow a tree from a vertex, adding the nearest vertex.", "Dijkstra finds the shortest path from one vertex.", "Route inspection pairs odd vertices to repeat the shortest extra edges."])],
 [("Minimum spanning tree", "A tree connecting all vertices with the minimum total weight."), ("Algorithm", "A finite set of instructions that solves a problem."), ("Critical path", "The longest path through an activity network, which determines the minimum completion time.")],
 [(2, 2, "State the difference between Kruskal's and Prim's algorithms.", ["Kruskal chooses edges in order of weight, avoiding cycles.", "Prim builds from a starting vertex, adding the nearest unconnected vertex."])])
print("maths done")
