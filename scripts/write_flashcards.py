# Flashcard decks. One JSON file per topic: [{id, front, back}].
# Literature quotations are only from texts out of copyright (Shakespeare,
# Dickens, Stevenson, Shelley, Blake, Tennyson, Owen, Wordsworth).
import json, os, re
ROOT = os.path.join(os.path.dirname(__file__), "..", "content", "flashcards")
def slug(s): return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
def deck(subject, board, topic, prefix, pairs):
    d = os.path.join(ROOT, subject, board); os.makedirs(d, exist_ok=True)
    cards = [{"id": f"{prefix}-{i+1}", "front": f, "back": b} for i, (f, b) in enumerate(pairs)]
    json.dump(cards, open(os.path.join(d, f"{topic}.json"), "w"), indent=2, ensure_ascii=False)
    return len(cards)
n = 0
B = "biology", "aqa"
n += deck(*B, "cell-biology", "bio-cb", [
 ("What happens in the mitochondria?", "Aerobic respiration, which releases energy for the cell."),
 ("What do ribosomes do?", "Make proteins (protein synthesis)."),
 ("Which three parts do plant cells have that animal cells don't?", "Chloroplasts, a permanent vacuole and a cellulose cell wall."),
 ("How is DNA stored in a prokaryotic (bacterial) cell?", "As a single loop in the cytoplasm, plus small rings called plasmids. There is no nucleus."),
 ("Magnification formula", "Magnification = image size ÷ real size."),
 ("Define osmosis.", "The diffusion of water from a dilute solution to a more concentrated solution through a partially permeable membrane."),
 ("Define active transport.", "Moving substances from a lower to a higher concentration (against the gradient), using energy from respiration."),
 ("What is a stem cell?", "An undifferentiated cell that can divide and become many other types of cell."),
 ("What happens in mitosis?", "One set of chromosomes is pulled to each end of the cell and the nucleus divides, making two identical cells."),
])
n += deck(*B, "organisation", "bio-org", [
 ("What is an enzyme?", "A biological catalyst: a protein that speeds up reactions without being used up."),
 ("What does 'denatured' mean for an enzyme?", "The active site changes shape (e.g. at high temperature or extreme pH), so the substrate no longer fits."),
 ("What does amylase break down?", "Starch into sugars."),
 ("Two jobs of bile", "Neutralises stomach acid and emulsifies fats. It is made in the liver and stored in the gall bladder."),
 ("Why is the human circulatory system called 'double'?", "The heart pumps blood to the lungs, then back to the heart, then to the rest of the body."),
 ("Arteries, veins, capillaries: one feature each", "Arteries: thick, elastic, muscular walls. Veins: valves. Capillaries: walls one cell thick."),
 ("What is coronary heart disease?", "Fatty material builds up in the coronary arteries, narrowing them and reducing blood flow to the heart muscle."),
 ("What do xylem and phloem carry?", "Xylem: water and mineral ions from the roots. Phloem: dissolved sugars (translocation)."),
 ("Four factors that increase the rate of transpiration", "Higher temperature, lower humidity, more air flow, brighter light."),
])
n += deck(*B, "infection-and-response", "bio-inf", [
 ("Four types of pathogen", "Bacteria, viruses, fungi and protists."),
 ("Measles: pathogen and spread", "A virus, spread by droplets from sneezes and coughs."),
 ("Malaria: pathogen and spread", "A protist, spread by mosquitoes."),
 ("Rose black spot: pathogen", "A fungus. Spores spread in water and wind."),
 ("Three ways white blood cells defend the body", "Phagocytosis, producing antibodies and producing antitoxins."),
 ("How does a vaccine work?", "A dead or inactive pathogen triggers antibodies and memory cells, so the body responds quickly if infected later."),
 ("Why can't antibiotics treat a cold?", "Colds are caused by viruses. Antibiotics only kill bacteria."),
 ("What is a double-blind trial?", "Neither the patients nor the doctors know who gets the drug and who gets the placebo."),
])
n += deck(*B, "bioenergetics", "bio-bio", [
 ("Photosynthesis word equation", "Carbon dioxide + water → glucose + oxygen (using light energy)."),
 ("Is photosynthesis endothermic or exothermic?", "Endothermic: it takes in energy from light."),
 ("Three limiting factors of photosynthesis", "Light intensity, carbon dioxide concentration and temperature."),
 ("Aerobic respiration word equation", "Glucose + oxygen → carbon dioxide + water."),
 ("Anaerobic respiration in muscles", "Glucose → lactic acid. It releases less energy than aerobic respiration."),
 ("Anaerobic respiration in yeast (fermentation)", "Glucose → ethanol + carbon dioxide. Used to make bread and alcoholic drinks."),
 ("What is oxygen debt?", "The extra oxygen needed after exercise to react with the lactic acid that built up."),
 ("What is metabolism?", "The sum of all the reactions in a cell or the body."),
])
n += deck(*B, "homeostasis-and-response", "bio-hom", [
 ("Define homeostasis.", "Regulating the internal conditions of a cell or organism to keep them at the best level for enzymes and cells."),
 ("Order of a reflex arc", "Stimulus → receptor → sensory neurone → relay neurone → motor neurone → effector."),
 ("What happens at a synapse?", "A chemical is released and diffuses across the gap to the next neurone."),
 ("What does insulin do?", "Lowers blood glucose: glucose moves into cells, and the liver and muscles store it as glycogen."),
 ("What does glucagon do?", "Raises blood glucose by causing glycogen to be converted back into glucose."),
 ("Type 1 vs type 2 diabetes", "Type 1: the pancreas makes too little insulin. Type 2: body cells stop responding to insulin."),
 ("What does adrenaline do?", "Increases heart rate and gets the body ready for 'fight or flight'. Made by the adrenal glands."),
 ("Which hormone causes ovulation?", "LH (luteinising hormone)."),
])
n += deck(*B, "inheritance-variation-and-evolution", "bio-inh", [
 ("What does meiosis produce?", "Four genetically different gametes, each with half the number of chromosomes."),
 ("What is a gene?", "A small section of DNA that codes for a particular protein."),
 ("What is the genome?", "All of the genetic material of an organism."),
 ("Genotype vs phenotype", "Genotype: the alleles you have (e.g. Bb). Phenotype: the characteristic you can see."),
 ("Sex chromosomes in females and males", "Females XX, males XY."),
 ("Cystic fibrosis vs polydactyly", "Cystic fibrosis is caused by a recessive allele. Polydactyly is caused by a dominant allele."),
 ("Natural selection in three steps", "Variation exists; the best-adapted individuals survive and breed; they pass on their alleles."),
 ("The three domains (Carl Woese)", "Archaea, bacteria and eukaryota."),
])
n += deck(*B, "ecology", "bio-eco", [
 ("Define a community.", "All the populations of different species living in a habitat."),
 ("Abiotic vs biotic factors", "Abiotic: non-living (light, temperature, water). Biotic: living (food, predators, pathogens)."),
 ("What starts every food chain?", "A producer, which makes its own food by photosynthesis."),
 ("Three ways carbon is returned to the air", "Respiration, combustion and decomposition."),
 ("How is carbon removed from the air?", "Photosynthesis."),
 ("What is biodiversity?", "The variety of all the different species of organisms on Earth or in an ecosystem."),
 ("How do you estimate a population with quadrats?", "Place quadrats randomly, find the mean number per quadrat, then scale up to the total area."),
])
C = "chemistry", "aqa"
n += deck(*C, "atomic-structure-and-the-periodic-table", "chem-as", [
 ("Atomic number", "The number of protons in an atom."),
 ("Mass number", "The number of protons plus neutrons."),
 ("What are isotopes?", "Atoms of the same element with different numbers of neutrons."),
 ("Relative charge of a proton, neutron and electron", "+1, 0, −1."),
 ("Electronic structure of sodium", "2,8,1."),
 ("Why do group 1 metals get more reactive down the group?", "The outer electron is further from the nucleus, so it is lost more easily."),
 ("Why do halogens get less reactive down group 7?", "The outer shell is further from the nucleus, so it is harder to gain an electron."),
 ("Why are noble gases unreactive?", "They have full outer shells."),
 ("What did the alpha scattering experiment show?", "Most of the mass of an atom is in a small, positive nucleus."),
])
n += deck(*C, "bonding-structure-and-the-properties-of-matter", "chem-bond", [
 ("Ionic bonding happens between…", "A metal and a non-metal. Electrons are transferred."),
 ("Covalent bonding happens between…", "Non-metals. Pairs of electrons are shared."),
 ("Describe metallic bonding.", "Positive metal ions in a sea of delocalised electrons."),
 ("Why do ionic compounds have high melting points?", "Strong electrostatic forces between oppositely charged ions in a giant lattice need lots of energy to overcome."),
 ("Why do simple molecules have low boiling points?", "The intermolecular forces are weak, so little energy is needed to separate the molecules."),
 ("Why does graphite conduct electricity?", "Each carbon makes three bonds, leaving one delocalised electron free to move."),
 ("Why are alloys harder than pure metals?", "Different-sized atoms distort the layers, so they can't slide over each other easily."),
 ("Size range of nanoparticles", "1 to 100 nanometres."),
])
n += deck(*C, "quantitative-chemistry", "chem-quant", [
 ("Law of conservation of mass", "No atoms are lost or made, so the total mass of products equals the total mass of reactants."),
 ("What is Mr?", "Relative formula mass: the sum of the relative atomic masses of all the atoms in the formula."),
 ("Moles formula (Higher)", "Moles = mass ÷ Mr."),
 ("Avogadro constant", "6.02 × 10²³ particles in one mole."),
 ("Concentration in g/dm³", "Mass of solute ÷ volume of solution in dm³."),
 ("What is the limiting reactant?", "The reactant that is used up first, which limits the amount of product."),
])
n += deck(*C, "chemical-changes", "chem-cc", [
 ("OIL RIG", "Oxidation Is Loss of electrons, Reduction Is Gain of electrons."),
 ("Acid + metal →", "Salt + hydrogen."),
 ("Acid + metal carbonate →", "Salt + water + carbon dioxide."),
 ("Neutralisation ionic equation", "H⁺ + OH⁻ → H₂O."),
 ("pH of acids, neutral and alkalis", "Below 7 acidic, 7 neutral, above 7 alkaline."),
 ("In electrolysis, where do positive ions go?", "To the negative electrode (cathode)."),
 ("Why is aluminium extracted by electrolysis?", "It is more reactive than carbon, so carbon can't reduce aluminium oxide."),
 ("How are metals less reactive than carbon extracted?", "Reduction with carbon."),
])
n += deck(*C, "energy-changes", "chem-en", [
 ("Exothermic reaction", "Transfers energy to the surroundings, so the temperature rises. E.g. combustion, neutralisation."),
 ("Endothermic reaction", "Takes in energy from the surroundings, so the temperature falls. E.g. thermal decomposition."),
 ("Activation energy", "The minimum energy particles need to react."),
 ("Bond breaking vs bond making (Higher)", "Breaking bonds takes in energy (endothermic). Making bonds releases energy (exothermic)."),
])
n += deck(*C, "the-rate-and-extent-of-chemical-change", "chem-rate", [
 ("Four factors that increase rate", "Temperature, concentration (or pressure), surface area and a catalyst."),
 ("Collision theory", "Particles must collide with at least the activation energy to react."),
 ("How does a catalyst work?", "It provides a route with a lower activation energy and isn't used up."),
 ("Mean rate of reaction", "Quantity of product formed ÷ time taken."),
 ("What is dynamic equilibrium?", "In a closed system, the forward and reverse reactions happen at the same rate."),
])
n += deck(*C, "organic-chemistry", "chem-org", [
 ("What is crude oil?", "A mixture of hydrocarbons, mostly alkanes, formed from ancient plankton."),
 ("General formula of alkanes", "CₙH₂ₙ₊₂."),
 ("First four alkanes", "Methane, ethane, propane, butane."),
 ("As hydrocarbon chains get longer…", "Boiling point and viscosity increase; flammability decreases."),
 ("What is cracking?", "Breaking long hydrocarbons into shorter, more useful ones and alkenes."),
 ("Test for alkenes", "They turn bromine water from orange to colourless."),
])
n += deck(*C, "chemical-analysis", "chem-ana", [
 ("Rf value", "Distance moved by the substance ÷ distance moved by the solvent."),
 ("Test for hydrogen", "A lit splint gives a squeaky pop."),
 ("Test for oxygen", "It relights a glowing splint."),
 ("Test for carbon dioxide", "It turns limewater milky (cloudy)."),
 ("Test for chlorine", "It bleaches damp litmus paper white."),
 ("What is a formulation?", "A mixture designed as a useful product, e.g. paint or medicine."),
])
n += deck(*C, "chemistry-of-the-atmosphere", "chem-atm", [
 ("Composition of today's atmosphere", "About 80% nitrogen, 20% oxygen, small amounts of other gases such as carbon dioxide."),
 ("Where did the early atmosphere come from?", "Volcanoes. It was mostly carbon dioxide."),
 ("Where did atmospheric oxygen come from?", "Photosynthesis by algae and plants."),
 ("Three greenhouse gases", "Carbon dioxide, methane and water vapour."),
 ("Why is carbon monoxide dangerous?", "It is toxic: it stops blood carrying oxygen."),
 ("Effect of sulfur dioxide and nitrogen oxides", "Acid rain and breathing problems."),
])
n += deck(*C, "using-resources", "chem-res", [
 ("What is potable water?", "Water that is safe to drink."),
 ("Three ways to sterilise water", "Chlorine, ozone or ultraviolet light."),
 ("What is desalination?", "Removing salt from sea water, e.g. by distillation or reverse osmosis."),
 ("What is a life cycle assessment?", "An assessment of a product's environmental impact from raw materials to disposal."),
])
P = "physics", "aqa"
n += deck(*P, "energy", "phy-en", [
 ("Kinetic energy", "Eₖ = ½mv²."),
 ("Gravitational potential energy", "Eₚ = mgh."),
 ("Elastic potential energy", "Eₑ = ½ke²."),
 ("Specific heat capacity equation", "ΔE = mcΔθ."),
 ("Power", "P = E ÷ t, or P = W ÷ t. Measured in watts."),
 ("Efficiency", "Useful output energy ÷ total input energy."),
 ("Three renewable energy resources", "E.g. solar, wind, hydroelectric (also tidal, wave, geothermal, bio-fuel)."),
])
n += deck(*P, "electricity", "phy-el", [
 ("Charge, current and time", "Q = It."),
 ("Potential difference, current and resistance", "V = IR."),
 ("Two power equations", "P = IV and P = I²R."),
 ("Energy transferred by an appliance", "E = Pt, or E = QV."),
 ("Series circuit rules", "Same current everywhere; potential difference is shared; total resistance is the sum."),
 ("Parallel circuit rules", "Same potential difference across each branch; the current splits."),
 ("How does a thermistor's resistance change?", "It decreases as temperature increases."),
 ("UK mains supply", "230 V, 50 Hz alternating current."),
 ("Wire colours in a plug", "Live: brown. Neutral: blue. Earth: green and yellow."),
])
n += deck(*P, "particle-model-of-matter", "phy-pm", [
 ("Density", "ρ = m ÷ V."),
 ("Specific latent heat", "E = mL. The energy to change the state of 1 kg with no change in temperature."),
 ("What is internal energy?", "The total kinetic and potential energy of all the particles in a system."),
 ("Why does gas pressure rise when heated in a fixed volume?", "Particles move faster, so they hit the walls more often and harder."),
])
n += deck(*P, "atomic-structure", "phy-at", [
 ("Alpha particle", "2 protons and 2 neutrons. Stopped by paper. Most ionising."),
 ("Beta particle", "A fast electron from the nucleus. Stopped by a few mm of aluminium."),
 ("Gamma ray", "An electromagnetic wave. Reduced by thick lead or concrete. Least ionising."),
 ("Half-life", "The time for half the radioactive nuclei in a sample to decay."),
 ("Irradiation vs contamination", "Irradiation: exposed to radiation from outside. Contamination: radioactive atoms get on or in something."),
 ("Unit of activity", "Becquerel (Bq): one decay per second."),
])
n += deck(*P, "forces", "phy-f", [
 ("Scalar vs vector", "A scalar has size only (e.g. speed). A vector has size and direction (e.g. velocity, force)."),
 ("Weight", "W = mg."),
 ("Work done", "W = Fs."),
 ("Hooke's law", "F = ke."),
 ("Newton's second law", "F = ma."),
 ("Acceleration equation", "a = Δv ÷ t."),
 ("Stopping distance", "Thinking distance + braking distance."),
 ("Momentum (Higher)", "p = mv."),
])
n += deck(*P, "waves", "phy-w", [
 ("Transverse vs longitudinal", "Transverse: vibrations at right angles to travel (light). Longitudinal: parallel to travel (sound)."),
 ("Wave speed equation", "v = fλ."),
 ("EM spectrum, long to short wavelength", "Radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma."),
 ("A use of microwaves", "Satellite communications or cooking."),
 ("A use of infrared", "Heaters, cooking, infrared cameras."),
 ("Danger of ultraviolet", "Skin ages prematurely and the risk of skin cancer increases."),
])
n += deck(*P, "magnetism-and-electromagnetism", "phy-mag", [
 ("Direction of magnetic field lines", "From the north pole to the south pole."),
 ("What is an induced magnet?", "A material that becomes magnetic when placed in a magnetic field."),
 ("How do you make an electromagnet stronger?", "More turns on the coil, a bigger current, or an iron core."),
 ("Force on a wire (motor effect)", "F = BIl."),
 ("Fleming's left-hand rule", "First finger: field. Second finger: current. Thumb: motion (force)."),
])
n += deck(*P, "space-physics", "phy-sp", [
 ("Life cycle of a Sun-sized star", "Nebula → protostar → main sequence → red giant → white dwarf → black dwarf."),
 ("Life cycle of a much bigger star", "… main sequence → red supergiant → supernova → neutron star or black hole."),
 ("What keeps a star stable on the main sequence?", "The outward pressure from fusion balances the inward pull of gravity."),
 ("What does red-shift show?", "Distant galaxies are moving away from us, so the universe is expanding, which supports the Big Bang theory."),
])
MA = "maths", "all"
n += deck(*MA, "structure-and-calculation", "m-sc", [
 ("HCF using prime factors", "Multiply the primes both numbers share, using the lowest powers."),
 ("LCM using prime factors", "Multiply every prime that appears, using the highest powers."),
 ("Standard form", "A × 10ⁿ, where 1 ≤ A < 10."),
 ("Index law: aᵐ × aⁿ", "aᵐ⁺ⁿ."),
 ("Index law: (aᵐ)ⁿ", "aᵐⁿ."),
 ("a⁰ and a⁻ⁿ", "a⁰ = 1 and a⁻ⁿ = 1 ÷ aⁿ."),
])
n += deck(*MA, "fractions-decimals-and-percentages", "m-fdp", [
 ("Multiplier for a 15% increase", "1.15."),
 ("Multiplier for a 15% decrease", "0.85."),
 ("Reverse percentage method", "Divide the new value by the multiplier."),
 ("Compound interest formula", "Amount = P × (1 + r/100)ⁿ."),
 ("Dividing fractions", "Keep the first fraction, flip the second, then multiply."),
])
n += deck(*MA, "measures-and-accuracy", "m-ma", [
 ("Bounds of 7.4 to 1 decimal place", "Lower bound 7.35, upper bound 7.45."),
 ("Upper bound of a ÷ b", "Upper bound of a ÷ lower bound of b."),
 ("1 m³ in cm³", "1 000 000 cm³."),
 ("Speed, distance, time", "Speed = distance ÷ time."),
])
n += deck(*MA, "notation-vocabulary-and-manipulation", "m-nvm", [
 ("Difference of two squares", "a² − b² = (a + b)(a − b)."),
 ("Expression vs equation vs identity", "Expression: no equals sign. Equation: true for some values. Identity (≡): true for all values."),
 ("To make x the subject…", "Do the inverse operations to both sides until x is on its own."),
 ("Factorising x² + bx + c", "Find two numbers that multiply to c and add to b."),
])
n += deck(*MA, "graphs", "m-gr", [
 ("Equation of a straight line", "y = mx + c: m is the gradient, c is the y-intercept."),
 ("Gradient between two points", "Change in y ÷ change in x."),
 ("Parallel lines", "Have the same gradient."),
 ("Perpendicular gradients (Higher)", "Multiply to −1."),
 ("Shape of y = x²", "A U-shaped parabola, symmetrical about the y-axis."),
])
n += deck(*MA, "solving-equations-and-inequalities", "m-sei", [
 ("Quadratic formula", "x = (−b ± √(b² − 4ac)) ÷ 2a."),
 ("Discriminant b² − 4ac", "Positive: two roots. Zero: one root. Negative: no real roots."),
 ("Inequalities: when do you flip the sign?", "When you multiply or divide both sides by a negative number."),
 ("Open vs filled circle on a number line", "Open: < or >. Filled: ≤ or ≥."),
])
n += deck(*MA, "sequences", "m-seq", [
 ("nth term of a linear sequence", "(common difference) × n + (first term − difference)."),
 ("Quadratic sequence: n² coefficient", "Half the second difference."),
 ("Fibonacci-type sequence", "Each term is the sum of the two before it."),
])
n += deck(*MA, "ratio-proportion-and-rates-of-change", "m-rp", [
 ("Sharing in a ratio", "Add the parts, divide the total by that, then multiply by each part."),
 ("Direct proportion", "y = kx."),
 ("Inverse proportion", "y = k ÷ x."),
 ("Density", "Density = mass ÷ volume."),
 ("Pressure", "Pressure = force ÷ area."),
])
n += deck(*MA, "properties-and-constructions", "m-pc", [
 ("Interior angles of a polygon", "(n − 2) × 180°."),
 ("Exterior angles of any polygon", "Add up to 360°."),
 ("Alternate angles", "Equal (Z shape)."),
 ("Corresponding angles", "Equal (F shape)."),
 ("Co-interior angles", "Add up to 180° (C shape)."),
 ("Angle at the centre (circle theorem)", "Twice the angle at the circumference."),
])
n += deck(*MA, "mensuration-and-calculation", "m-mc", [
 ("Area of a circle", "πr²."),
 ("Circumference", "πd or 2πr."),
 ("Area of a trapezium", "½(a + b)h."),
 ("Pythagoras' theorem", "a² + b² = c²."),
 ("SOH CAH TOA", "sin = opp ÷ hyp, cos = adj ÷ hyp, tan = opp ÷ adj."),
 ("Volume of a prism", "Area of cross-section × length."),
 ("Sine rule (Higher)", "a ÷ sin A = b ÷ sin B."),
 ("Cosine rule (Higher)", "a² = b² + c² − 2bc cos A."),
])
n += deck(*MA, "vectors", "m-vec", [
 ("Adding column vectors", "Add the top numbers and add the bottom numbers."),
 ("Parallel vectors", "One is a multiple of the other."),
 ("Vector from A to B", "AB = −a + b, if OA = a and OB = b."),
])
n += deck(*MA, "probability", "m-pr", [
 ("P(not A)", "1 − P(A)."),
 ("Independent events: P(A and B)", "P(A) × P(B)."),
 ("Mutually exclusive: P(A or B)", "P(A) + P(B)."),
 ("Expected frequency", "Probability × number of trials."),
 ("Relative frequency", "Number of times it happened ÷ number of trials."),
])
n += deck(*MA, "statistics", "m-st", [
 ("Mean", "Total of the values ÷ number of values."),
 ("Median", "The middle value when the data is in order."),
 ("Mode", "The most common value."),
 ("Range", "Largest value − smallest value."),
 ("Mean from a frequency table", "Σ(value × frequency) ÷ total frequency."),
])
EL = "english-literature", "all"  # set texts are the same on every board
ELA = "english-literature", "aqa"
n += deck(*EL, "macbeth", "lit-mac", [
 ("“Fair is foul, and foul is fair”", "The witches, Act 1 Scene 1. Nothing is as it seems; sets up appearance versus reality."),
 ("“Stars, hide your fires; Let not light see my black and deep desires”", "Macbeth, Act 1 Scene 4. He hides his ambition to be king."),
 ("“look like th' innocent flower, But be the serpent under 't”", "Lady Macbeth, Act 1 Scene 5. Deception; links to the serpent in Eden."),
 ("“Vaulting ambition, which o'erleaps itself”", "Macbeth, Act 1 Scene 7. He knows ambition is his only motive, and that it could make him fall."),
 ("“Is this a dagger which I see before me”", "Macbeth, Act 2 Scene 1. His guilty mind hallucinates before he kills Duncan."),
 ("“Will all great Neptune's ocean wash this blood Clean from my hand?”", "Macbeth, Act 2 Scene 2. Guilt that can never be washed away."),
 ("“O, full of scorpions is my mind, dear wife!”", "Macbeth, Act 3 Scene 2. His mind is tormented by fear and guilt."),
 ("“Out, damned spot!”", "Lady Macbeth, Act 5 Scene 1, sleepwalking. Her guilt has broken her."),
 ("“Life's but a walking shadow”", "Macbeth, Act 5 Scene 5. Life feels meaningless after Lady Macbeth's death."),
 ("Context: James I", "Believed in witchcraft and the divine right of kings, so killing a king (regicide) was the worst crime."),
])
n += deck(*EL, "a-christmas-carol", "lit-acc", [
 ("“solitary as an oyster”", "The narrator on Scrooge, Stave 1. He is isolated and hard on the outside."),
 ("“decrease the surplus population”", "Scrooge, Stave 1. His cruel attitude to the poor, later thrown back at him."),
 ("“I wear the chain I forged in life”", "Marley's ghost, Stave 1. Greed in life has consequences after death."),
 ("“Mankind was my business”", "Marley's ghost, Stave 1. Dickens's message about social responsibility."),
 ("“This boy is Ignorance. This girl is Want.”", "The Ghost of Christmas Present, Stave 3. A warning to society about neglecting the poor."),
 ("“God bless Us, Every One!”", "Tiny Tim. Represents goodness and the cost of poverty."),
 ("“I will honour Christmas in my heart, and try to keep it all the year”", "Scrooge, Stave 4. His redemption."),
 ("Context: 1843", "Dickens wrote during the 'Hungry Forties', angered by poverty and the workhouses created by the 1834 Poor Law."),
])
n += deck(*EL, "the-strange-case-of-dr-jekyll-and-mr-hyde", "lit-jh", [
 ("“man is not truly one, but truly two”", "Jekyll, in his full statement. The duality of human nature."),
 ("“trampled calmly over the child's body”", "Enfield, Chapter 1, describing Hyde. Shocking, casual violence."),
 ("“with ape-like fury”", "The maid's account of Carew's murder. Links Hyde to Darwin's ideas about evolution."),
 ("“I incline to Cain's heresy”", "Utterson, Chapter 1. He doesn't judge others, which is why people confide in him."),
 ("Context: 1886", "Late Victorian England: respectability, secrecy, fears about science and degeneration."),
 ("Who narrates most of the story?", "It follows Utterson the lawyer; the truth comes in Lanyon's and Jekyll's written accounts at the end."),
])
n += deck(*EL, "an-inspector-calls", "lit-aic", [
 ("When was it written and when is it set?", "Written 1945, set in 1912, before both world wars."),
 ("What is Priestley's main message?", "Social responsibility: we are all responsible for each other."),
 ("Who changes most?", "The younger generation, Sheila and Eric. Mr and Mrs Birling mostly don't."),
 ("Who is Eva Smith?", "A working-class young woman each family member treated badly. She stands for the powerless poor."),
 ("What is the effect of Birling's comments about the Titanic and war?", "Dramatic irony: the audience knows he's wrong, so they doubt his other views."),
 ("What is the Inspector's role?", "He acts as Priestley's mouthpiece and makes each character face what they did."),
])
n += deck(*EL, "blood-brothers", "lit-bb", [
 ("Who wrote it and when?", "Willy Russell, first performed in 1983, set in Liverpool."),
 ("What is the central story?", "Twins Mickey and Eddie are separated at birth and raised in different social classes."),
 ("What is the narrator's role?", "Comments on the action and builds tension, reminding us of fate and superstition."),
 ("Main themes", "Social class, fate and superstition, nature versus nurture, friendship."),
 ("Who are Mrs Johnstone and Mrs Lyons?", "Mrs Johnstone is the twins' working-class mother. Mrs Lyons is the wealthy woman who takes Eddie."),
])
n += deck(*ELA, "power-and-conflict-poetry", "lit-pc", [
 ("“Look on my works, ye Mighty, and despair!”", "Ozymandias, Shelley. The ruler's arrogance; his power has crumbled to nothing."),
 ("“sneer of cold command”", "Ozymandias, Shelley. The cruelty of power, preserved only in stone."),
 ("“mind-forg'd manacles”", "London, Blake. People are trapped by their own thinking and by those in power."),
 ("“Into the valley of Death / Rode the six hundred”", "The Charge of the Light Brigade, Tennyson. Repetition and rhythm honour the soldiers."),
 ("“Some one had blunder'd”", "The Charge of the Light Brigade, Tennyson. Criticism of the commanders' mistake."),
 ("“But nothing happens.”", "Exposure, Owen. The refrain shows the futility of waiting in the freezing trenches."),
 ("“Our brains ache, in the merciless iced east winds that knive us”", "Exposure, Owen. Nature is the real enemy."),
 ("“a huge peak, black and huge”", "Extract from The Prelude, Wordsworth. Nature's power overwhelms the speaker."),
])
EG = "english-language", "aqa"
for t, pairs in {
 "question-1-listing-information": [("Paper 1 Q1: marks and time", "4 marks, about 5 minutes. List four true things from the lines given."),("How to answer Q1", "Use short quotations or paraphrase, only from the lines named.")],
 "question-2-language-analysis": [("Paper 1 Q2: marks and time", "8 marks, about 10 minutes."),("What does Q2 want?", "How the writer uses language: words, phrases, techniques and sentence forms, and their effects."),("Pathetic fallacy", "Weather or setting that reflects mood."),("Semantic field", "A group of words linked by one theme.")],
 "question-3-structure": [("Paper 1 Q3: marks and time", "8 marks, about 10 minutes."),("What does Q3 want?", "How the whole text is structured: shifts in focus, time, place or mood, and why."),("Cyclical structure", "The ending returns to the opening.")],
 "question-4-evaluating-a-statement": [("Paper 1 Q4: marks and time", "20 marks, about 25 minutes."),("How to answer Q4", "Say how far you agree, then evaluate the writer's methods with quotations.")],
 "question-5-descriptive-or-narrative-writing": [("Question 5: marks", "40 marks: 24 for content and organisation, 16 for technical accuracy."),("Time for Q5", "About 45 minutes, including 5 to plan and 5 to check.")],
 "question-2-summarising-differences": [("Paper 2 Q2: marks", "8 marks. Summarise differences between the two sources, with inferences.")],
 "question-3-language-analysis-non-fiction": [("Paper 2 Q3: marks", "12 marks, about 15 minutes. Language analysis of one source.")],
 "question-4-comparing-perspectives": [("Paper 2 Q4: marks", "16 marks, about 20 minutes. Compare the writers' perspectives and methods."),("Comparison connectives", "Whereas, similarly, in contrast, likewise, on the other hand.")],
 "question-5-writing-to-present-a-viewpoint": [("Persuasive devices", "Direct address, rhetorical questions, rule of three, statistics, anecdotes, counter-argument."),("Formats you might be asked for", "Article, letter, speech, essay or leaflet.")],
}.items():
    n += deck(*EG, t, "lang-" + slug(t)[:24], pairs)
print(n, "flashcards")

# --- added: Computer Science, Business, Geography (AQA) ---
CS = "computer-science", "aqa"
m = 0
m += deck(*CS, "fundamentals-of-algorithms", "cs-alg", [
 ("What is an algorithm?", "A sequence of steps that can be followed to complete a task."),
 ("Decomposition", "Breaking a problem into smaller sub-problems that are easier to solve."),
 ("Abstraction", "Removing unnecessary detail from a problem to focus on what matters."),
 ("Linear search", "Checks each item in turn. Works on unsorted data."),
 ("Binary search", "Repeatedly halves a sorted list by comparing with the middle item. Data must be sorted."),
 ("Bubble sort", "Repeatedly compares adjacent pairs and swaps them if they are in the wrong order."),
 ("Merge sort", "Splits the list into single items, then merges them back together in order. Usually faster than bubble sort on large lists."),
])
m += deck(*CS, "fundamentals-of-data-representation", "cs-data", [
 ("Bits in a byte", "8."),
 ("Bits in a nibble", "4."),
 ("Binary 1010 in denary", "10."),
 ("Hexadecimal digits after 9", "A, B, C, D, E, F (10 to 15)."),
 ("Why do programmers use hexadecimal?", "It is shorter and easier to read than binary, and converts to it easily (one hex digit = 4 bits)."),
 ("Image file size (bits)", "Width × height × colour depth."),
 ("Sound file size (bits)", "Sample rate × sample resolution × seconds."),
 ("Lossy vs lossless compression", "Lossy removes data permanently. Lossless keeps all the data so the original can be rebuilt."),
])
m += deck(*CS, "computer-systems", "cs-sys", [
 ("Hardware vs software", "Hardware is the physical parts of a computer. Software is the programs that run on it."),
 ("What does the ALU do?", "Carries out arithmetic and logical operations."),
 ("What does the control unit do?", "Decodes instructions and controls the flow of data in the CPU."),
 ("Three factors that affect CPU performance", "Clock speed, number of cores and cache size."),
 ("RAM vs ROM", "RAM is volatile and holds programs in use. ROM is non-volatile and holds the start-up instructions."),
 ("AND gate output", "1 only when both inputs are 1."),
 ("OR gate output", "1 when at least one input is 1."),
 ("NOT gate", "Reverses the input."),
])
m += deck(*CS, "fundamentals-of-computer-networks", "cs-net", [
 ("LAN vs WAN", "A LAN covers a small area such as one site. A WAN covers a large geographical area."),
 ("What is a protocol?", "A set of rules for how data is sent across a network."),
 ("What does HTTPS add to HTTP?", "Encryption, so data sent between browser and server is secure."),
 ("Star topology", "Every device connects to a central switch. If one cable fails, only that device is affected."),
 ("What is a firewall?", "Hardware or software that monitors traffic and blocks unauthorised access."),
])
m += deck(*CS, "cyber-security", "cs-cyber", [
 ("What is phishing?", "Fake messages that trick people into giving away personal details."),
 ("What is malware?", "Software designed to harm a computer or steal data, such as viruses, trojans and spyware."),
 ("What is social engineering?", "Manipulating people into breaking security procedures."),
 ("Penetration testing", "Testing a system by simulating attacks to find weaknesses."),
 ("Two ways to protect against attacks", "E.g. strong passwords, two-factor authentication, anti-malware software, automatic updates."),
])
B2 = "business", "aqa"
m += deck(*B2, "business-in-the-real-world", "bus-rw", [
 ("What is an entrepreneur?", "Someone who takes a risk to start a business."),
 ("Sole trader: key feature", "Owned by one person with unlimited liability."),
 ("Unlimited liability", "The owner is personally responsible for all the business's debts."),
 ("Private limited company (Ltd)", "Owned by shareholders with limited liability; shares cannot be sold to the public."),
 ("What are stakeholders?", "Anyone with an interest in a business, e.g. owners, employees, customers, suppliers, the local community."),
 ("Two business aims", "E.g. survival, profit, growth, market share."),
])
m += deck(*B2, "finance", "bus-fin", [
 ("Revenue", "Selling price × quantity sold."),
 ("Total costs", "Fixed costs + variable costs."),
 ("Profit", "Revenue − total costs."),
 ("Break-even point", "Where total revenue equals total costs: no profit and no loss."),
 ("Break-even output formula", "Fixed costs ÷ (selling price − variable cost per unit)."),
 ("Average rate of return (ARR)", "Average annual profit ÷ cost of investment × 100."),
 ("What does a cash-flow forecast show?", "Expected money coming in and going out over a period."),
])
m += deck(*B2, "marketing", "bus-mkt", [
 ("The marketing mix", "Price, product, promotion and place (the 4 Ps)."),
 ("Primary vs secondary research", "Primary is new data collected first-hand. Secondary uses data that already exists."),
 ("Market segmentation", "Dividing a market into groups of customers with similar characteristics."),
 ("Product life cycle stages", "Development, introduction, growth, maturity, decline."),
])
G = "geography", "aqa"
m += deck(*G, "the-challenge-of-natural-hazards", "geo-haz", [
 ("What is a natural hazard?", "A natural process that could cause death, injury or damage to property."),
 ("Constructive plate margin", "Plates move apart; magma rises to form new crust."),
 ("Destructive plate margin", "Oceanic crust is subducted under continental crust, causing earthquakes and explosive volcanoes."),
 ("Conservative plate margin", "Plates slide past each other; earthquakes but no volcanoes."),
 ("Primary vs secondary effects", "Primary: immediate effects of the hazard. Secondary: effects that follow later, e.g. disease or fire."),
 ("Four ways to reduce tectonic risk", "Monitoring, prediction, protection and planning."),
])
m += deck(*G, "the-living-world", "geo-liv", [
 ("What is an ecosystem?", "A community of living things interacting with each other and the non-living environment."),
 ("Producer, consumer, decomposer", "Producers make food by photosynthesis; consumers eat other organisms; decomposers break down dead material."),
 ("Rainforest soil", "Thin and nutrient-poor, because nutrients are recycled quickly by plants."),
 ("Two causes of deforestation", "E.g. logging, farming, mineral extraction, road building, energy development."),
])
m += deck(*G, "urban-issues-and-challenges", "geo-urb", [
 ("Urbanisation", "An increase in the proportion of people living in towns and cities."),
 ("Push and pull factors", "Push factors drive people away from rural areas; pull factors attract them to cities."),
 ("What is a megacity?", "An urban area with more than 10 million people."),
 ("What is urban sprawl?", "Unplanned growth of a city into the surrounding countryside."),
])
print(m, "extra flashcards")
