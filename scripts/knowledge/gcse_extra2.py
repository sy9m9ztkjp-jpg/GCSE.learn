from kb import write
def mk(S):
    def k(t, s, pts, terms, qs, h="Key ideas"): write(S, t, s, [(h, pts)], terms, qs)
    return k

k = mk("media-studies")
k("media-language", "How media products communicate meaning through codes, conventions, genre and narrative.",
 ["Semiotics (Barthes): signs, denotation and connotation.", "Technical codes: camera shots, angles, lighting, editing. Visual codes: colour, clothing, gesture.", "Genre conventions and hybridity.", "Narrative theory: Todorov's equilibrium; Propp's character types; Lévi-Strauss's binary oppositions."],
 [("Denotation", "The literal meaning of a sign."), ("Connotation", "The associated or suggested meaning of a sign."), ("Genre", "A category of media products with shared conventions."), ("Binary opposition", "Paired opposites that create conflict, such as good and evil."), ("Equilibrium", "The state of balance at the start and end of a narrative (Todorov).")],
 [(1, 1, "Who developed the theory of narrative equilibrium?", ["Todorov."]), (2, 4, "Explain how a film poster uses media language to suggest genre.", ["Colour palette connotes genre.", "Typography / font style.", "Images / iconography.", "Tagline or star billing, with effect."])])
k("media-representations", "How media products represent people, places, events and issues, and how this can create or challenge stereotypes.",
 ["Representation is constructed and selected.", "Stereotypes and countertypes.", "Theories: Mulvey's male gaze; Gauntlett on identity; Hall's representation.", "Representations of gender, ethnicity, age and social groups."],
 [("Representation", "How people, places or ideas are shown in the media."), ("Stereotype", "An oversimplified, widely held image of a group."), ("Male gaze", "Mulvey's idea that media position audiences to view women as objects."), ("Countertype", "A representation that challenges a stereotype.")],
 [(1, 1, "Who developed the theory of the male gaze?", ["Laura Mulvey."]), (3, 8, "Explore how gender is represented in two of the set products you have studied.", ["Gender representation in product 1.", "Media language used to construct it.", "Gender representation in product 2.", "Comparison.", "Reference to theory.", "Link to context.", "Stereotypes / countertypes discussed.", "Well-developed, balanced argument."])])
k("media-industries", "How media organisations work: ownership, funding, production, distribution, regulation and technology.",
 ["Conglomerates, vertical and horizontal integration.", "Public service broadcasting (BBC licence fee) versus commercial funding.", "Regulators: Ofcom, IPSO, BBFC, PEGI.", "Convergence and digital distribution."],
 [("Conglomerate", "A large company owning many media businesses."), ("Convergence", "Media technologies and industries merging, such as watching TV on phones."), ("Regulation", "Rules controlling media content."), ("Public service broadcasting", "Broadcasting for the public good, such as the BBC.")],
 [(1, 1, "Which body regulates UK television?", ["Ofcom."]), (2, 2, "Give two ways a media product can be funded.", ["Advertising.", "Subscription / licence fee / sales."])])
k("media-audiences", "How media target, reach and are interpreted by audiences.",
 ["Audience segmentation: demographics and psychographics.", "Uses and gratifications (Blumler and Katz): information, personal identity, integration, entertainment.", "Hall's reception theory: preferred, negotiated, oppositional readings.", "Active versus passive audiences; fandom; participation online."],
 [("Demographics", "Audience data such as age, gender and income."), ("Psychographics", "Audience data based on values, attitudes and lifestyle."), ("Uses and gratifications", "The theory that audiences actively choose media to meet needs."), ("Oppositional reading", "Rejecting the intended message of a text.")],
 [(1, 1, "Name one of Hall's three readings.", ["Preferred / negotiated / oppositional."])])
k("media-contexts", "Historical, social, cultural, political and economic contexts shape media products and how they are read.",
 ["Products reflect their time, e.g. older adverts' gender roles.", "Political contexts shape news.", "Economic contexts shape production budgets and funding."],
 [("Social context", "The values and attitudes of society at the time."), ("Historical context", "The period in which a product was made.")],
 [(2, 3, "Explain how the historical context affects a set product you have studied.", ["Identifies relevant context.", "Links to specific features of the product.", "Explains effect on meaning."])])
k("close-study-products", "Set products studied in depth across forms: TV, film, radio, music videos, video games, newspapers, magazines, advertising and online media.",
 ["Know each set product's media language, representations, industry and audience.", "Compare products from different periods.", "Use subject terminology and theory."],
 [("Close study product", "A set media product studied in depth."), ("Media form", "A type of media, such as television or video games.")],
 [(3, 6, "Analyse how a video game set product targets its audience.", ["Audience identified.", "Media language features.", "Uses and gratifications.", "Industry marketing.", "Examples from the product.", "Clear analysis."])])
k("nea-production", "The NEA (30%): planning and creating your own media product to a board-set brief, with a statement of intent.",
 ["Research similar products.", "Write a statement of intent.", "Plan and create the product using media language for the target audience.", "Original content only."],
 [("Statement of intent", "A short explanation of how your production meets the brief."), ("Brief", "The task set by the exam board.")],
 [(1, 1, "What document explains how your production meets the brief?", ["The statement of intent."])])

k = mk("music")
k("elements-of-music", "The musical elements (DR SMITH): dynamics, rhythm, structure, melody, instrumentation, texture, harmony, plus tempo and tonality.",
 ["Dynamics: pp, p, mp, mf, f, ff, crescendo, diminuendo.", "Rhythm and metre: syncopation, dotted rhythms, simple and compound time.", "Structure: binary (AB), ternary (ABA), rondo, verse-chorus, theme and variations.", "Melody: conjunct, disjunct, sequence, ostinato.", "Texture: monophonic, homophonic, polyphonic.", "Harmony and tonality: major, minor, modal; perfect and imperfect cadences."],
 [("Syncopation", "Accenting off-beats."), ("Ostinato", "A short repeated pattern."), ("Homophonic", "A melody with chordal accompaniment."), ("Polyphonic", "Several independent melodic lines together."), ("Perfect cadence", "Chord V to chord I, sounding finished."), ("Ternary form", "A three-part structure, ABA.")],
 [(1, 1, "What is an ostinato?", ["A short repeated musical pattern."]), (2, 2, "Name the chords in a perfect cadence.", ["V", "to I."])])
k("western-classical-tradition", "Music from the Baroque, Classical and Romantic periods.",
 ["Baroque (1600-1750): harpsichord, basso continuo, terraced dynamics, ornamentation (Bach, Handel, Vivaldi).", "Classical (1750-1820): balanced phrases, Alberti bass, sonata form, the orchestra grows (Haydn, Mozart, Beethoven).", "Romantic (1820-1900): expressive, larger orchestras, chromatic harmony, programme music."],
 [("Basso continuo", "A continuous bass line with harmony, typical of Baroque music."), ("Alberti bass", "A broken-chord accompaniment pattern."), ("Sonata form", "Exposition, development and recapitulation."), ("Terraced dynamics", "Sudden changes between loud and soft.")],
 [(1, 1, "Which period used basso continuo?", ["Baroque."]), (2, 3, "Describe three features of Classical-period music.", ["Balanced, regular phrases.", "Alberti bass / clear melody and accompaniment.", "Sonata form / growing orchestra."])])
k("popular-music", "Popular music styles from blues and rock 'n' roll to musicals, pop and electronic music.",
 ["Blues: 12-bar structure, blue notes.", "Rock: power chords, distorted guitar, riffs.", "Musicals: solo songs, ensemble numbers, recitative-like dialogue.", "Production: sampling, loops, effects (reverb, delay, auto-tune)."],
 [("12-bar blues", "A chord pattern of 12 bars using chords I, IV and V."), ("Riff", "A short repeated melodic idea in popular music."), ("Sampling", "Reusing a recording in a new piece."), ("Hook", "A catchy musical phrase.")],
 [(1, 1, "Which three chords are used in a 12-bar blues?", ["I, IV and V."])])
k("traditional-and-world-music", "Traditional and world music: African drumming, Indian classical music, Latin American, Celtic and fusion styles.",
 ["African drumming: polyrhythms, call and response, djembe.", "Indian classical music: raga, tala, sitar, tabla, drone.", "Samba: batucada, surdo, call and response.", "Fusion combines styles."],
 [("Raga", "A set of notes forming the basis of an Indian melody."), ("Tala", "A rhythmic cycle in Indian music."), ("Call and response", "A phrase answered by another phrase."), ("Polyrhythm", "Several different rhythms played at once.")],
 [(1, 1, "What is a tala?", ["A rhythmic cycle in Indian classical music."])])
k("film-and-game-music", "How music creates mood, character and tension in film and video games.",
 ["Leitmotif: a theme linked to a character or idea.", "Diegetic and non-diegetic music.", "Mickey-mousing: music matching action.", "Game music loops and adapts to gameplay."],
 [("Leitmotif", "A recurring theme linked to a character, place or idea."), ("Non-diegetic music", "Music the characters can't hear, such as a soundtrack."), ("Mickey-mousing", "Music that closely matches on-screen action.")],
 [(1, 1, "What is a leitmotif?", ["A recurring theme linked to a character or idea."]), (2, 3, "Explain how a composer could create tension in a film scene.", ["Low dissonant chords / tremolo strings.", "Crescendo / rising pitch.", "Fast or irregular rhythms / silence."])])
k("composing", "Composition coursework: a free composition and one to a board-set brief, together worth 30%.",
 ["Develop ideas using repetition, sequence, variation and contrast.", "Choose a clear structure.", "Write for instruments' ranges and capabilities.", "Use software or notation to present the score or recording."],
 [("Sequence", "A melodic idea repeated at a higher or lower pitch."), ("Brief", "A set starting point for a composition."), ("Score", "Written notation of a piece.")],
 [(2, 2, "Give two ways to develop a melody.", ["Sequence.", "Inversion / augmentation / variation."])])
k("performing", "Performance coursework: solo and ensemble performances, recorded, worth 30%.",
 ["Accuracy of pitch and rhythm.", "Expression and interpretation.", "Technical control.", "Difficulty level affects marks."],
 [("Ensemble", "A group performance."), ("Interpretation", "The performer's choices about how to play a piece.")],
 [(1, 1, "What is an ensemble?", ["A group of performers playing together."])])
k("listening-and-appraising", "The listening exam: answering questions on set and unfamiliar pieces using musical vocabulary.",
 ["Listen for each element in turn.", "Use precise terms rather than vague descriptions.", "For longer answers, compare features and their effect.", "Practise with dictation of rhythms and melodies."],
 [("Appraise", "Evaluate music using musical terms."), ("Dictation", "Writing down music you hear.")],
 [(3, 8, "Compare two pieces you have studied, focusing on texture and harmony.", ["Texture of piece 1 described accurately.", "Texture of piece 2.", "Harmony of piece 1.", "Harmony of piece 2.", "Similarities.", "Differences.", "Effect on the listener.", "Precise terminology."])])

k = mk("physical-education")
k("applied-anatomy-and-physiology", "The skeletal, muscular, cardiovascular and respiratory systems and how they respond to exercise.",
 ["Skeleton functions: support, protection, movement, blood cell production, mineral storage.", "Joints: ball and socket, hinge; movements: flexion, extension, abduction, adduction, rotation, circumduction.", "Antagonistic muscle pairs: biceps and triceps.", "Cardiac output = stroke volume × heart rate.", "Aerobic and anaerobic respiration; oxygen debt (EPOC).", "Short-term effects of exercise: increased heart rate, breathing rate, lactic acid."],
 [("Cardiac output", "The volume of blood pumped by the heart per minute."), ("Stroke volume", "The volume of blood pumped per beat."), ("Antagonistic pair", "Muscles working together, one contracting while the other relaxes."), ("EPOC", "Excess post-exercise oxygen consumption, or oxygen debt."), ("Tidal volume", "The volume of air breathed in or out in a normal breath."), ("Anaerobic respiration", "Releasing energy without oxygen, producing lactic acid.")],
 [(1, 1, "Give the equation for cardiac output.", ["Stroke volume × heart rate."]), (2, 2, "A performer has stroke volume 80 ml and heart rate 150 bpm. Calculate cardiac output.", ["80 × 150.", "12,000 ml/min (12 l/min)."]), (2, 4, "Explain two short-term effects of exercise on the cardiovascular system.", ["Heart rate increases.", "To deliver more oxygen to muscles.", "Stroke volume / cardiac output increases.", "Explained."])])
k("movement-analysis", "Levers, planes and axes of movement.",
 ["First, second and third class levers; most body levers are third class.", "Mechanical advantage of second-class levers.", "Planes: sagittal, frontal, transverse. Axes: frontal, sagittal, longitudinal."],
 [("Fulcrum", "The pivot point of a lever."), ("Sagittal plane", "The plane dividing the body into left and right; flexion and extension happen here."), ("Third-class lever", "A lever with the effort between the fulcrum and the load.")],
 [(1, 1, "Which class of lever is at the elbow during a bicep curl?", ["Third class."]), (2, 2, "Name the plane and axis for a somersault.", ["Sagittal plane.", "Frontal axis."])])
k("physical-training", "Components of fitness, fitness tests, principles and methods of training.",
 ["Components: cardiovascular endurance, strength, muscular endurance, flexibility, body composition, agility, balance, coordination, power, reaction time, speed.", "Tests: multi-stage fitness test, sit and reach, 30 m sprint, Illinois agility.", "SPORT principles and FITT (frequency, intensity, time, type).", "Training methods: continuous, fartlek, interval, circuit, weight, plyometric.", "Training zones: aerobic 60-80% and anaerobic 80-90% of maximum heart rate (220 − age)."],
 [("Fartlek training", "Speed play: varying pace and terrain in continuous exercise."), ("Plyometrics", "Explosive jumping exercises to develop power."), ("Progressive overload", "Gradually increasing training demands."), ("Reversibility", "Losing fitness when training stops.")],
 [(2, 2, "Calculate the maximum heart rate of a 16-year-old.", ["220 − 16.", "204 bpm."]), (1, 1, "Which fitness test measures flexibility?", ["Sit and reach test."])])
k("sports-psychology", "Skill and ability, goal setting, information processing, guidance, feedback, arousal and motivation.",
 ["Skills: basic or complex, open or closed, self-paced or externally paced.", "SMART goals.", "Information processing: input, decision making, output, feedback.", "Guidance: visual, verbal, manual, mechanical.", "Inverted-U theory of arousal.", "Intrinsic and extrinsic motivation."],
 [("Open skill", "A skill affected by the environment, such as a football pass."), ("Closed skill", "A skill not affected by the environment, such as a free throw."), ("Inverted-U theory", "Performance is best at moderate arousal."), ("Intrinsic motivation", "Motivation from within, such as enjoyment.")],
 [(1, 1, "Is a tennis serve self-paced or externally paced?", ["Self-paced."]), (2, 3, "Explain the inverted-U theory.", ["Performance improves as arousal increases.", "Up to an optimum level.", "Too much arousal makes performance decline."])])
k("socio-cultural-influences", "Participation, commercialisation, sponsorship, media, ethics and drugs in sport.",
 ["Factors affecting participation: gender, age, disability, ethnicity, socio-economic group.", "Golden triangle: sport, sponsorship, media.", "Sportsmanship and gamesmanship.", "Performance-enhancing drugs: stimulants, beta blockers, anabolic steroids, EPO, blood doping.", "Spectator behaviour and hooliganism."],
 [("Commercialisation", "Managing sport for profit."), ("Gamesmanship", "Bending the rules to gain an advantage."), ("Anabolic steroids", "Drugs that increase muscle mass and strength."), ("Golden triangle", "The link between sport, sponsorship and the media.")],
 [(1, 1, "Which type of drug lowers heart rate and reduces anxiety?", ["Beta blockers."])])
k("health-fitness-and-wellbeing", "Physical, emotional and social health; sedentary lifestyles; diet and nutrition for sport.",
 ["Physical, emotional and social wellbeing.", "Sedentary lifestyle risks: obesity, heart disease, diabetes.", "Somatotypes: endomorph, mesomorph, ectomorph.", "Balanced diet, hydration and energy use."],
 [("Sedentary lifestyle", "A lifestyle with little physical activity."), ("Mesomorph", "A muscular body type."), ("Hydration", "Having enough water in the body.")],
 [(1, 1, "Which somatotype is muscular?", ["Mesomorph."])])
k("use-of-data", "Collecting, presenting and analysing quantitative and qualitative data in sport.",
 ["Quantitative data: numbers. Qualitative: descriptions and opinions.", "Tables, bar charts, line graphs.", "Analyse trends and evaluate data."],
 [("Quantitative data", "Data that can be measured in numbers."), ("Qualitative data", "Descriptive data based on opinions or observations.")],
 [(1, 1, "Is a heart rate reading quantitative or qualitative data?", ["Quantitative."])])
k("nea-practical-performance", "Practical performance in three activities (team, individual and either), plus a written analysis and evaluation of performance.",
 ["Perform skills in isolation and in full context.", "Analyse strengths and weaknesses.", "Write an action plan with training methods."],
 [("Action plan", "A plan to improve a weakness using training."), ("Full context", "Performing in a competitive match or event.")],
 [(2, 2, "Give two things to include in an action plan.", ["Weakness identified with a training method.", "Timescale / SMART goals / FITT."])])

k = mk("statistics")
k("the-data-handling-cycle", "The cycle of a statistical investigation: plan, collect, process and represent, interpret and discuss.",
 ["Plan: hypothesis and the data needed.", "Collect: primary or secondary data.", "Process and represent: calculations, charts.", "Interpret and discuss: conclusions, limitations, next steps."],
 [("Hypothesis", "A statement that can be tested with data."), ("Primary data", "Data collected by you."), ("Secondary data", "Data collected by someone else.")],
 [(1, 1, "Name the four stages of the data handling cycle.", ["Plan, collect, process and represent, interpret and discuss."]), (2, 2, "Give one advantage and one disadvantage of secondary data.", ["Advantage: quick / cheap / large datasets.", "Disadvantage: may be unreliable / not exactly what is needed."])])
k("data-collection-and-sampling", "Types of data, sampling methods, questionnaires and experimental design.",
 ["Qualitative and quantitative; discrete and continuous.", "Population and sample; sampling frame.", "Random, systematic, stratified, quota, cluster, convenience sampling.", "Stratified sample size = (group size ÷ population) × sample size.", "Good questionnaire design; pilot studies; control groups."],
 [("Sampling frame", "A list of the population from which a sample is taken."), ("Stratified sample", "A sample with each group represented in proportion."), ("Pilot study", "A small trial to test a survey or experiment."), ("Continuous data", "Data that can take any value in a range.")],
 [(2, 2, "A school has 300 Year 10 and 200 Year 11 students. How many Year 10 students should be in a stratified sample of 50?", ["300 ÷ 500 × 50.", "30."])])
k("processing-and-presenting-data", "Tabulating and representing data with charts and diagrams.",
 ["Tally and frequency tables; two-way tables.", "Bar charts, pie charts, stem-and-leaf diagrams.", "Histograms: frequency density = frequency ÷ class width.", "Cumulative frequency graphs and box plots.", "Choropleth maps; population pyramids."],
 [("Frequency density", "Frequency divided by class width, used in histograms."), ("Box plot", "A diagram showing median, quartiles and range."), ("Choropleth map", "A map shaded to show data values.")],
 [(2, 2, "A class 10 ≤ x < 30 has frequency 40. Find its frequency density.", ["40 ÷ 20.", "2."])])
k("measures-of-central-tendency", "Mean, median, mode and when to use each, including weighted means and grouped data.",
 ["Mean = sum ÷ number of values; affected by outliers.", "Median: the middle value; good for skewed data.", "Mode: most common value; used for qualitative data.", "Estimating the mean from grouped data using midpoints.", "Weighted mean."],
 [("Mean", "The sum of values divided by the number of values."), ("Median", "The middle value when data is in order."), ("Mode", "The most common value."), ("Weighted mean", "A mean where values have different importance.")],
 [(2, 2, "Find the mean of 4, 7, 8, 9, 12.", ["40 ÷ 5.", "8."])])
k("measures-of-spread", "Range, interquartile range, standard deviation, outliers and skew.",
 ["Range = largest − smallest.", "IQR = upper quartile − lower quartile.", "Standard deviation measures spread about the mean.", "Outliers: below LQ − 1.5 × IQR or above UQ + 1.5 × IQR.", "Skew: positive (tail to the right) and negative."],
 [("Interquartile range", "The difference between the upper and lower quartiles."), ("Outlier", "A value very different from the rest."), ("Positive skew", "Data with a long tail to the right; mean > median.")],
 [(2, 2, "LQ = 12 and UQ = 20. Find the upper limit for outliers.", ["IQR = 8; 20 + 1.5 × 8.", "32."])])
k("correlation-and-regression", "Scatter diagrams, correlation, Spearman's rank and lines of best fit.",
 ["Positive, negative and no correlation.", "Correlation does not imply causation.", "Line of best fit passes through the mean point; y = a + bx.", "Interpolation is reliable; extrapolation is not.", "Spearman's rank correlation coefficient from −1 to +1."],
 [("Correlation", "A relationship between two variables."), ("Causation", "When one variable directly causes changes in another."), ("Extrapolation", "Predicting outside the range of the data."), ("Spearman's rank", "A coefficient measuring how well two rankings agree.")],
 [(1, 1, "What does a Spearman's rank coefficient of −1 show?", ["Perfect negative correlation."])])
k("time-series", "Data recorded over time: trends, seasonal variation and moving averages.",
 ["Plot time series graphs.", "Moving averages smooth seasonal variation to show the trend.", "Seasonal variation and mean seasonal variation."],
 [("Moving average", "The mean of a set number of consecutive values, used to show trend."), ("Seasonal variation", "A regular pattern that repeats over time."), ("Trend", "The general direction of a time series.")],
 [(2, 2, "Find the first 3-point moving average of 6, 9, 12, 8.", ["(6 + 9 + 12) ÷ 3.", "9."])])
k("index-numbers", "Index numbers compare values to a base year: simple, chain base and weighted indices, CPI and RPI.",
 ["Simple index = (value ÷ base value) × 100.", "Chain base index compares to the previous period.", "Weighted index numbers.", "CPI and RPI measure inflation."],
 [("Index number", "A value showing change relative to a base of 100."), ("Base year", "The year used for comparison, set at 100."), ("CPI", "Consumer price index, a measure of inflation.")],
 [(2, 2, "A price was £40 in the base year and is now £50. Find the index number.", ["50 ÷ 40 × 100.", "125."])])
k("probability", "Probability scales, sample spaces, Venn and tree diagrams, conditional probability and risk.",
 ["P(not A) = 1 − P(A).", "Mutually exclusive: P(A or B) = P(A) + P(B).", "Independent: P(A and B) = P(A) × P(B).", "Conditional probability from tree diagrams and two-way tables.", "Expected frequency = probability × number of trials."],
 [("Mutually exclusive", "Events that can't happen together."), ("Independent events", "Events where one doesn't affect the other."), ("Expected frequency", "Probability multiplied by the number of trials.")],
 [(2, 2, "P(rain) = 0.3. Find the expected number of rainy days in 30 days.", ["0.3 × 30.", "9."])])
k("probability-distributions", "Binomial and normal distributions (higher tier) and quality assurance.",
 ["Binomial: fixed trials, two outcomes, constant probability.", "Normal distribution: symmetrical; about 95% within 2 standard deviations of the mean.", "Standardised scores = (value − mean) ÷ SD.", "Quality assurance charts with action and warning limits."],
 [("Normal distribution", "A symmetrical, bell-shaped distribution."), ("Standardised score", "How many standard deviations a value is from the mean."), ("Binomial distribution", "The number of successes in a fixed number of trials.")],
 [(2, 2, "Mean 50, SD 5. Find the standardised score for 60.", ["(60 − 50) ÷ 5.", "2."])])
print("batch 2 done")
