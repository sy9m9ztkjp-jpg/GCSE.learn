from kb import write
def mk(S):
    def k(t, s, pts, terms, qs): write(S, t, s, [("Key ideas", pts)], terms, qs)
    return k
def E(q, m, lines): return (3, m, q, lines)
PS = ["Accurate knowledge of theory / research.", "Research evidence described.", "Evaluation: supporting / contradicting evidence.", "Methodological issues considered.", "Issues and debates / applications.", "Clear, coherent argument."]
k = mk("alevel-psychology")
k("social-influence", "How others change our behaviour: conformity, obedience, resistance and minority influence, leading to social change.",
 ["Conformity types: compliance, identification, internalisation; normative and informational influence.", "Asch's line study; Zimbardo's Stanford prison experiment.", "Milgram's obedience studies; agentic state; legitimacy of authority.", "Resistance: social support, locus of control.", "Minority influence: consistency, commitment, flexibility."],
 [("Conformity", "Changing behaviour or belief because of real or imagined group pressure."), ("Normative social influence", "Conforming to be liked or accepted."), ("Informational social influence", "Conforming because we believe others are right."), ("Agentic state", "Acting on behalf of an authority figure, not taking responsibility."), ("Locus of control", "How far people believe they control events in their lives.")],
 [(1, 1, "What is informational social influence?", ["Conforming because you think others are right."]), (2, 4, "Outline Milgram's procedure.", ["Participants told to give shocks to a 'learner'.", "Shocks increased in 15 V steps up to 450 V.", "Experimenter used prods.", "65% went to 450 V."]), E("Discuss research into obedience.", 16, PS)])
k("memory", "Models of memory, types of long-term memory, explanations of forgetting and eyewitness testimony.",
 ["Multi-store model (Atkinson and Shiffrin).", "Working memory model (Baddeley and Hitch).", "Episodic, semantic and procedural LTM.", "Forgetting: interference and retrieval failure.", "Eyewitness testimony: leading questions (Loftus and Palmer), anxiety, the cognitive interview."],
 [("Capacity", "How much a memory store holds."), ("Duration", "How long a memory store holds information."), ("Coding", "The form in which information is stored."), ("Interference", "Forgetting because one memory disrupts another.")],
 [(1, 1, "Name the four components of the working memory model.", ["Central executive, phonological loop, visuo-spatial sketchpad, episodic buffer."]), E("Evaluate the multi-store model of memory.", 16, PS)])
k("attachment", "Attachment between infants and caregivers: interactions, stages, animal studies, explanations, types and the effects of deprivation.",
 ["Reciprocity and interactional synchrony.", "Schaffer's stages of attachment.", "Lorenz and Harlow animal studies.", "Learning theory versus Bowlby's monotropic theory.", "Ainsworth's Strange Situation: secure, insecure-avoidant, insecure-resistant.", "Maternal deprivation and Romanian orphan studies."],
 [("Monotropy", "Bowlby's idea that infants form one special attachment."), ("Critical period", "A time window in which attachment must form."), ("Internal working model", "A mental template of relationships from the first attachment.")],
 [(1, 1, "Who developed the Strange Situation?", ["Mary Ainsworth."]), E("Discuss Bowlby's monotropic theory of attachment.", 16, PS)])
k("psychopathology", "Defining abnormality and explaining and treating phobias, depression and OCD.",
 ["Definitions: statistical infrequency, deviation from social norms, failure to function, deviation from ideal mental health.", "Phobias: two-process model; systematic desensitisation and flooding.", "Depression: Beck's negative triad, Ellis' ABC; CBT.", "OCD: genetic and neural explanations; SSRIs."],
 [("Systematic desensitisation", "Gradually exposing a person to a feared stimulus while relaxed."), ("Negative triad", "Beck's negative views of self, world and future."), ("SSRI", "A selective serotonin reuptake inhibitor, an antidepressant drug.")],
 [(1, 1, "Name the treatment based on gradual exposure with relaxation.", ["Systematic desensitisation."]), E("Discuss the cognitive approach to explaining and treating depression.", 16, PS)])
k("approaches-in-psychology", "Origins of psychology and the major approaches: behaviourist, social learning, cognitive, biological, psychodynamic and humanistic.",
 ["Wundt and introspection.", "Behaviourism: classical and operant conditioning.", "Social learning theory (Bandura): modelling, vicarious reinforcement.", "Cognitive: schema, inference, cognitive neuroscience.", "Biological: genes, neurochemistry, evolution.", "Psychodynamic (Freud) and humanistic (Maslow, Rogers)."],
 [("Classical conditioning", "Learning by association."), ("Operant conditioning", "Learning through reinforcement and punishment."), ("Vicarious reinforcement", "Learning by seeing others rewarded."), ("Self-actualisation", "Reaching one's full potential (Maslow).")],
 [(1, 1, "Who carried out the Bobo doll studies?", ["Albert Bandura."]), E("Compare the behaviourist and humanistic approaches.", 16, PS)])
k("biopsychology", "The nervous and endocrine systems, neurons, localisation of function, brain plasticity, ways of studying the brain and biological rhythms.",
 ["Central and peripheral nervous systems; fight or flight.", "Neurons and synaptic transmission.", "Localisation: motor, somatosensory, visual, auditory, Broca's and Wernicke's areas.", "Plasticity and functional recovery.", "fMRI, EEG, ERPs, post-mortems.", "Circadian, infradian, ultradian rhythms."],
 [("Synaptic transmission", "Chemical communication between neurons."), ("Plasticity", "The brain's ability to change through experience."), ("Circadian rhythm", "A roughly 24-hour biological cycle.")],
 [(1, 1, "Which area is responsible for speech production?", ["Broca's area."]), E("Discuss research into localisation of function in the brain.", 16, PS)])
k("research-methods", "Experimental and non-experimental methods, design, sampling, ethics, data handling and statistics.",
 ["Lab, field, natural and quasi-experiments.", "Independent groups, repeated measures, matched pairs.", "Sampling: random, systematic, stratified, opportunity, volunteer.", "Reliability and validity.", "Statistical tests: sign test, Mann-Whitney, Wilcoxon, Spearman, chi-squared."],
 [("Operationalisation", "Defining variables so they can be measured."), ("Internal validity", "Whether the study measured what it intended."), ("Demand characteristics", "Cues that let participants guess the aim."), ("Type I error", "Wrongly rejecting a true null hypothesis (false positive).")],
 [(1, 1, "What is a type I error?", ["Rejecting a true null hypothesis (a false positive)."]), (2, 3, "Give one strength and one weakness of repeated measures.", ["Strength: controls participant variables.", "Weakness: order effects.", "Explanation."])])
k("issues-and-debates", "Gender and culture bias, free will versus determinism, nature-nurture, holism-reductionism, idiographic-nomothetic, and ethics.",
 ["Alpha and beta bias; androcentrism.", "Universality, ethnocentrism, cultural relativism.", "Hard and soft determinism.", "Interactionist approach.", "Socially sensitive research."],
 [("Androcentrism", "Centring male thinking and behaviour as the norm."), ("Reductionism", "Breaking behaviour into simple parts."), ("Nomothetic", "Studying general laws across groups.")],
 [(1, 1, "What is androcentrism?", ["Treating male behaviour as the norm."]), E("Discuss the nature-nurture debate in psychology.", 16, PS)])
k("relationships", "Evolutionary explanations, factors affecting attraction, theories of romantic relationships, virtual and parasocial relationships.",
 ["Sexual selection and partner preferences.", "Self-disclosure, physical attractiveness, filter theory.", "Social exchange, equity theory, Rusbult's investment model.", "Duck's phase model of breakdown.", "Parasocial relationships."],
 [("Self-disclosure", "Revealing personal information to a partner."), ("Equity theory", "People seek fairness in relationships."), ("Parasocial relationship", "A one-sided relationship, such as with a celebrity.")],
 [(1, 1, "Name a theory of relationship breakdown.", ["Duck's phase model."]), E("Discuss social exchange theory.", 16, PS)])
k("schizophrenia", "Classification, diagnosis, biological and psychological explanations and treatments of schizophrenia.",
 ["Positive symptoms (hallucinations, delusions) and negative symptoms (avolition, speech poverty).", "Reliability and validity of diagnosis.", "Genetic and dopamine hypotheses.", "Family dysfunction and cognitive explanations.", "Antipsychotics, CBT, family therapy, token economies; diathesis-stress."],
 [("Positive symptom", "An addition to normal experience, such as hallucinations."), ("Negative symptom", "A loss of usual abilities, such as avolition."), ("Diathesis-stress model", "Illness results from a vulnerability plus a trigger.")],
 [(1, 1, "Give one positive symptom of schizophrenia.", ["Hallucinations / delusions."]), E("Discuss the dopamine hypothesis of schizophrenia.", 16, PS)])
k("aggression", "Neural, hormonal, genetic, ethological, evolutionary and social psychological explanations of aggression, including in institutions and media.",
 ["Limbic system, serotonin, testosterone.", "MAOA gene.", "Ethology: innate releasing mechanisms.", "Frustration-aggression; social learning; deindividuation.", "Prison aggression: dispositional and situational.", "Media influences."],
 [("Deindividuation", "Loss of personal identity in a crowd."), ("Frustration-aggression hypothesis", "Frustration always leads to aggression."), ("Importation model", "Prisoners bring aggressive traits into prison.")],
 [(1, 1, "Which hormone is linked to aggression?", ["Testosterone."]), E("Discuss social psychological explanations of aggression.", 16, PS)])

SOC = ["Accurate knowledge of sociological theories and studies.", "Application to the question / item.", "Analysis of arguments.", "Evaluation using competing perspectives.", "Use of concepts and evidence.", "Supported conclusion."]
k = mk("alevel-sociology")
k("education", "The role of education, differential achievement by class, gender and ethnicity, in-school processes and education policy.",
 ["Functionalism: meritocracy, value consensus (Durkheim, Parsons).", "Marxism: correspondence principle (Bowles and Gintis), myth of meritocracy.", "Class: material and cultural deprivation, cultural capital (Bourdieu).", "In-school: labelling, streaming, subcultures.", "Policy: marketisation, academies."],
 [("Meritocracy", "A system where success is based on ability and effort."), ("Cultural capital", "Knowledge, attitudes and values that give middle-class pupils an advantage."), ("Labelling", "Attaching a definition to someone, which can affect them."), ("Marketisation", "Bringing market forces like competition into education.")],
 [(1, 1, "Who developed the concept of cultural capital?", ["Pierre Bourdieu."]), E("Evaluate the view that in-school factors are the main cause of class differences in achievement.", 30, SOC)])
k("research-methods", "Quantitative and qualitative methods, practical, ethical and theoretical issues, and methods in context.",
 ["Positivism versus interpretivism.", "Questionnaires, structured and unstructured interviews, participant observation.", "Official statistics, documents.", "PET: practical, ethical, theoretical (reliability, validity, representativeness)."],
 [("Positivism", "Using scientific, quantitative methods to find social facts."), ("Interpretivism", "Using qualitative methods to understand meaning."), ("Validity", "Whether data give a true picture."), ("Reliability", "Whether results can be repeated.")],
 [(2, 4, "Outline two strengths of participant observation.", ["High validity.", "Explained.", "Insight into meanings / flexibility.", "Explained."])])
k("families-and-households", "Family structures, roles and relationships, childhood, demographic change and family diversity.",
 ["Functionalist, Marxist, feminist and postmodern views of the family.", "Changing family patterns: divorce, cohabitation, lone parents.", "Conjugal roles and domestic labour.", "Social construction of childhood.", "Demography: births, deaths, migration, ageing."],
 [("Nuclear family", "Two parents and their children."), ("Symmetrical family", "A family where partners share roles more equally (Young and Willmott)."), ("Social construction", "Something shaped by society rather than nature.")],
 [(1, 1, "Who described the symmetrical family?", ["Young and Willmott."]), E("Evaluate the view that the family benefits all its members.", 20, SOC)])
k("beliefs-in-society", "Religion, ideology and science; religion and social change; organisations and secularisation.",
 ["Functionalism (Durkheim), Marxism, feminism on religion.", "Weber: Protestant ethic.", "Church, sect, denomination, cult; NRMs.", "Secularisation debate."],
 [("Secularisation", "The declining importance of religion in society."), ("Sect", "A small religious group in tension with society."), ("Protestant ethic", "Weber's idea that Calvinism encouraged capitalism.")],
 [(1, 1, "What is secularisation?", ["The declining importance of religion in society."]), E("Evaluate the view that religion is a conservative force.", 20, SOC)])
k("crime-and-deviance", "Theories of crime, patterns by class, gender and ethnicity, globalisation, media, and crime control.",
 ["Functionalism (Durkheim, Merton's strain theory), subcultural theory.", "Labelling theory (Becker).", "Marxism and left and right realism.", "Gender and crime; ethnicity and crime.", "Surveillance, punishment, victims."],
 [("Anomie", "Normlessness, a lack of shared norms."), ("Strain theory", "Merton's idea that crime results from a gap between goals and means."), ("Moral panic", "Exaggerated public concern about a group seen as a threat.")],
 [(1, 1, "Who developed strain theory?", ["Robert Merton."]), E("Evaluate labelling theory's explanations of crime.", 30, SOC)])
k("sociological-theory", "Consensus and conflict, structure and action, modernity and postmodernity, sociology and science, value freedom and social policy.",
 ["Functionalism, Marxism, feminism, interactionism, postmodernism.", "Structuration (Giddens).", "Is sociology a science? Popper, Kuhn.", "Value freedom debate."],
 [("Structure", "Large-scale social forces shaping behaviour."), ("Action", "Individuals creating society through interaction."), ("Value freedom", "Keeping personal values out of research.")],
 [(1, 1, "Who developed structuration theory?", ["Anthony Giddens."]), E("Evaluate the view that sociology can and should be a science.", 30, SOC)])
k("the-media", "Ownership and control, news selection, representations and media effects.",
 ["Pluralist and Marxist views of ownership.", "News values and gatekeeping.", "Representations of gender, ethnicity, age, class.", "Effects models: hypodermic, two-step flow, uses and gratifications."],
 [("Gatekeeping", "Deciding what becomes news."), ("News values", "Criteria journalists use to choose stories."), ("Hypodermic syringe model", "The idea that media directly inject messages into a passive audience.")],
 [(1, 1, "What is gatekeeping?", ["Deciding what becomes news."]), E("Evaluate the view that media representations reinforce stereotypes.", 20, SOC)])
k("global-development", "Theories and definitions of development, aid, trade, TNCs, globalisation and inequality.",
 ["Modernisation theory (Rostow).", "Dependency theory (Frank).", "World systems theory.", "Aid, debt, trade, NGOs."],
 [("Modernisation theory", "The view that countries develop by adopting Western values and industry."), ("Dependency theory", "The view that underdevelopment is caused by exploitation by rich nations.")],
 [(1, 1, "Who proposed stages of economic growth?", ["Walt Rostow."]), E("Evaluate modernisation theory.", 20, SOC)])

EC = ["Accurate knowledge of economic concepts.", "Application to the context / data.", "Analysis using diagrams and chains of reasoning.", "Evaluation: weighing / depends on.", "Supported judgement.", "Clear structure."]
k = mk("alevel-economics")
k("the-economic-problem", "Scarcity, choice, opportunity cost, production possibility frontiers, specialisation and economic systems.",
 ["Scarcity: unlimited wants, limited resources.", "Factors of production: land, labour, capital, enterprise.", "PPFs show trade-offs and growth.", "Positive and normative statements.", "Market, command and mixed economies."],
 [("Opportunity cost", "The value of the next best alternative given up."), ("Scarcity", "Limited resources relative to unlimited wants."), ("Normative statement", "A value judgement that can't be tested."), ("Positive statement", "A statement that can be tested with evidence.")],
 [(1, 1, "Define opportunity cost.", ["The next best alternative given up."]), (2, 2, "Explain what a point inside a PPF shows.", ["Unemployed or inefficiently used resources.", "The economy could produce more of both goods."])])
k("price-determination-in-markets", "Demand, supply, elasticity and market equilibrium.",
 ["Shifts versus movements along curves.", "Equilibrium price where demand equals supply.", "PED, YED, XED and PES.", "Consumer and producer surplus.", "Indirect taxes and subsidies."],
 [("Price elasticity of demand", "The responsiveness of quantity demanded to a change in price."), ("Equilibrium", "Where demand equals supply."), ("Consumer surplus", "The difference between what consumers are willing to pay and what they pay.")],
 [(2, 2, "Price rises 10% and quantity demanded falls 5%. Calculate PED.", ["−5 / 10.", "−0.5 (inelastic)."]), E("Evaluate the impact of an indirect tax on a market with inelastic demand.", 15, EC)])
k("production-costs-and-revenue", "Production, costs in the short and long run, economies of scale, revenue and profit.",
 ["Law of diminishing returns.", "Fixed, variable, average and marginal costs.", "Economies and diseconomies of scale.", "Profit maximisation where MC = MR."],
 [("Marginal cost", "The cost of producing one more unit."), ("Economies of scale", "Falling average costs as output increases."), ("Normal profit", "The minimum profit to keep a firm in the industry.")],
 [(1, 1, "At what output does a firm maximise profit?", ["Where MC = MR."]), (2, 2, "Give two types of internal economies of scale.", ["Technical.", "Purchasing / financial / managerial."])])
k("market-structures", "Perfect competition, monopolistic competition, oligopoly and monopoly; efficiency and contestability.",
 ["Perfect competition: many firms, homogeneous products, normal profit in the long run.", "Monopoly: one firm, barriers to entry, supernormal profit.", "Oligopoly: interdependence, collusion, game theory, kinked demand.", "Allocative, productive and dynamic efficiency.", "Contestable markets."],
 [("Barrier to entry", "Something that makes it hard for new firms to enter."), ("Allocative efficiency", "Where price equals marginal cost."), ("Collusion", "Firms co-operating to restrict competition.")],
 [(1, 1, "What is allocative efficiency?", ["Where price equals marginal cost."]), E("Evaluate whether monopolies are always against the public interest.", 25, EC)])
k("the-labour-market", "Demand and supply of labour, wage determination, monopsony, trade unions and minimum wages.",
 ["Labour demand is derived from demand for the product; MRP theory.", "Wage differentials.", "Monopsony employers.", "Trade unions and minimum wages.", "Discrimination."],
 [("Derived demand", "Demand for labour that comes from demand for the goods it makes."), ("Monopsony", "A market with a single buyer, such as one main employer."), ("Marginal revenue product", "The extra revenue from employing one more worker.")],
 [(1, 1, "What is a monopsony?", ["A market with a single buyer."]), E("Evaluate the effects of a rise in the national minimum wage.", 15, EC)])
k("market-failure-and-government-intervention", "Public goods, externalities, merit and demerit goods, information failure and government failure.",
 ["Public goods: non-rival and non-excludable; the free-rider problem.", "Negative and positive externalities.", "Taxes, subsidies, regulation, tradable permits.", "Government failure: unintended consequences, information gaps."],
 [("Externality", "A cost or benefit to a third party."), ("Public good", "A good that is non-rival and non-excludable."), ("Merit good", "A good that is under-consumed and has positive externalities."), ("Government failure", "When intervention makes allocation worse.")],
 [(1, 1, "Give two characteristics of a public good.", ["Non-rival and non-excludable."]), E("Evaluate the use of taxation to correct negative externalities.", 25, EC)])
k("macroeconomic-indicators", "Measuring economic performance: growth, inflation, unemployment and the balance of payments.",
 ["GDP and real versus nominal.", "CPI inflation.", "Unemployment: ILO measure, claimant count; types.", "Current account."],
 [("Real GDP", "GDP adjusted for inflation."), ("Inflation", "A sustained rise in the general price level."), ("Structural unemployment", "Unemployment caused by changes in the economy's structure.")],
 [(1, 1, "What does CPI measure?", ["The change in average prices of a basket of goods and services."]), (2, 2, "Explain the difference between real and nominal GDP.", ["Nominal: current prices.", "Real: adjusted for inflation."])])
k("aggregate-demand-and-supply", "AD = C + I + G + (X − M), aggregate supply, the multiplier and equilibrium national income.",
 ["Components of AD.", "SRAS and LRAS: Keynesian and classical.", "Multiplier = 1 / (1 − MPC) or 1 / MPW.", "Demand-pull and cost-push inflation."],
 [("Aggregate demand", "Total planned spending in an economy."), ("Multiplier", "The ratio of the final change in income to the initial change in spending."), ("LRAS", "The economy's productive capacity.")],
 [(2, 2, "MPC = 0.8. Calculate the multiplier.", ["1 / (1 − 0.8).", "5."])])
k("macroeconomic-policy", "Monetary, fiscal and supply-side policies and their effectiveness.",
 ["Bank of England MPC sets Bank Rate to target 2% CPI.", "Quantitative easing.", "Fiscal policy: taxation and government spending; budget deficit and national debt.", "Supply-side policies: market-based and interventionist."],
 [("Monetary policy", "Using interest rates and money supply to manage the economy."), ("Fiscal policy", "Using taxation and government spending."), ("Supply-side policy", "Policies to increase the economy's productive capacity."), ("Quantitative easing", "The central bank creating money to buy assets.")],
 [(1, 1, "What is the UK's inflation target?", ["2% CPI."]), E("Evaluate the effectiveness of monetary policy in controlling inflation.", 25, EC)])
k("financial-markets", "Money, financial markets, banks, the central bank and the 2008 financial crisis.",
 ["Functions of money.", "Money, capital and foreign exchange markets.", "Commercial banks and liquidity versus profitability.", "Central bank role and regulation.", "Moral hazard and systemic risk."],
 [("Moral hazard", "Taking more risk because someone else bears the cost."), ("Liquidity", "How easily an asset turns into cash."), ("Systemic risk", "The risk that one failure causes the whole system to fail.")],
 [(1, 1, "What is moral hazard?", ["Taking more risk because someone else bears the cost."])])
k("international-economics", "Globalisation, trade, comparative advantage, protectionism, exchange rates and development.",
 ["Comparative advantage.", "Tariffs, quotas, subsidies.", "Trading blocs and the WTO.", "Floating and fixed exchange rates.", "Development strategies."],
 [("Comparative advantage", "Producing a good at a lower opportunity cost than another country."), ("Tariff", "A tax on imports."), ("Depreciation", "A fall in the value of a floating currency.")],
 [(1, 1, "What is a tariff?", ["A tax on imports."]), E("Evaluate the case for protectionism.", 25, EC)])

BU = ["Knowledge of business concepts.", "Application to the case study.", "Analysis: chains of reasoning.", "Evaluation: weighs both sides.", "Justified judgement.", "Uses data from the case."]
k = mk("alevel-business")
k("what-is-business", "Business purpose, ownership forms, objectives and the external environment.",
 ["Sole traders, partnerships, private and public limited companies.", "Objectives: profit, growth, survival, CSR.", "Stakeholders and shareholders.", "PESTLE factors."],
 [("Limited liability", "Owners only lose what they invested."), ("Stakeholder", "Anyone affected by or affecting a business."), ("Shareholder", "An owner of shares in a company.")],
 [(1, 1, "What is limited liability?", ["Owners can only lose what they invested."])])
k("managers-and-decision-making", "Management styles, leadership, decision-making models, decision trees and stakeholder mapping.",
 ["Autocratic, democratic, paternalistic, laissez-faire.", "Scientific decision-making.", "Decision trees: expected value.", "Stakeholder mapping."],
 [("Expected value", "The weighted average outcome of a decision."), ("Laissez-faire", "A leadership style giving staff freedom.")],
 [(2, 2, "A decision has a 60% chance of £100k and a 40% chance of −£20k. Calculate its expected value.", ["0.6 × 100 + 0.4 × −20.", "£52k."])])
k("marketing", "Marketing objectives, market research, segmentation, the marketing mix (7Ps) and price elasticity.",
 ["Primary and secondary research; sampling.", "Segmentation, targeting, positioning.", "Product life cycle; Boston Matrix.", "7Ps."],
 [("Market segmentation", "Dividing a market into groups of similar customers."), ("Boston Matrix", "A tool classifying products by market share and growth."), ("Price elasticity of demand", "Responsiveness of demand to price.")],
 [(1, 1, "Name the four Boston Matrix categories.", ["Stars, cash cows, question marks, dogs."]), E("Evaluate the importance of the marketing mix to a business's success.", 16, BU)])
k("operations", "Operational objectives, efficiency, capacity, quality, inventory and supply chain.",
 ["Productivity and capacity utilisation.", "Lean production; just-in-time.", "Quality control and assurance; TQM; kaizen.", "Supplier management."],
 [("Capacity utilisation", "Actual output as a percentage of maximum output."), ("Just-in-time", "Receiving stock only when needed."), ("Kaizen", "Continuous improvement.")],
 [(2, 2, "Output is 800 and capacity is 1,000. Calculate capacity utilisation.", ["800 / 1,000 × 100.", "80%."])])
k("finance", "Financial objectives, budgets, cash flow, break-even, profitability and sources of finance.",
 ["Break-even = fixed costs ÷ contribution per unit.", "Cash flow forecasts.", "Budgets and variance analysis.", "Internal and external finance."],
 [("Contribution", "Selling price minus variable cost per unit."), ("Break-even", "The output where total revenue equals total costs."), ("Cash flow", "Money flowing in and out of a business.")],
 [(2, 2, "Fixed costs £10,000, price £15, variable cost £5. Calculate break-even.", ["Contribution = £10.", "1,000 units."])])
k("human-resources", "HR objectives, organisational design, workforce planning, motivation and employee relations.",
 ["Labour turnover and productivity.", "Organisational structure: hierarchy, span of control.", "Motivation: Taylor, Mayo, Maslow, Herzberg.", "Employee representation."],
 [("Labour turnover", "The percentage of staff leaving in a period."), ("Span of control", "The number of subordinates a manager supervises."), ("Hygiene factors", "Herzberg's factors that prevent dissatisfaction.")],
 [(1, 1, "Who proposed motivators and hygiene factors?", ["Herzberg."])])
k("analysing-the-strategic-position", "Mission and objectives, financial ratio analysis, the external environment, competition and investment appraisal.",
 ["SWOT and PESTLE.", "Porter's five forces.", "Ratios: ROCE, current ratio, gearing.", "Investment appraisal: payback, ARR, NPV."],
 [("ROCE", "Return on capital employed: operating profit ÷ capital employed × 100."), ("Gearing", "The proportion of capital from long-term debt."), ("Net present value", "Discounted future cash flows minus the investment.")],
 [(1, 1, "What does gearing measure?", ["The proportion of capital from long-term borrowing."])])
k("choosing-strategic-direction", "Strategic direction (Ansoff's matrix) and positioning (Porter's generic strategies).",
 ["Ansoff: market penetration, product development, market development, diversification.", "Porter: cost leadership, differentiation, focus.", "Competitive advantage."],
 [("Ansoff's matrix", "A tool for choosing growth strategies by product and market."), ("Diversification", "New products in new markets, the riskiest strategy.")],
 [(1, 1, "Which Ansoff strategy is riskiest?", ["Diversification."]), E("Evaluate whether diversification is the best strategy for a business seeking growth.", 20, BU)])
k("strategic-methods", "How to pursue strategies: growth, mergers and takeovers, innovation, internationalisation and digital technology.",
 ["Organic and inorganic growth.", "Horizontal, vertical and conglomerate integration.", "Innovation and R&D.", "Offshoring, reshoring, multinational strategy."],
 [("Organic growth", "Growth from within a business."), ("Vertical integration", "Merging with a firm at a different supply chain stage.")],
 [(1, 1, "What is organic growth?", ["Growth from within the business."])])
k("managing-strategic-change", "Causes of change, Lewin's force field analysis, culture, implementing strategy and why strategies fail.",
 ["Kotter's eight steps.", "Lewin's force field.", "Handy's cultures.", "Resistance to change."],
 [("Organisational culture", "The values and attitudes shared within a business."), ("Force field analysis", "Lewin's tool weighing driving and restraining forces.")],
 [(1, 1, "Name Handy's four cultures.", ["Power, role, task, person."]), E("Evaluate why many strategic changes fail.", 20, BU)])

PO = ["Accurate knowledge of political concepts and institutions.", "Relevant, recent examples.", "Analysis of arguments.", "Evaluation of competing views.", "Substantiated judgement.", "Coherent structure."]
k = mk("alevel-politics")
def p(t, s, pts, terms, q1, essayq): k(t, s, pts, terms, [q1, E(essayq, 30, PO)])
p("democracy-and-participation", "Direct and representative democracy, participation, suffrage and pressure for reform.", ["Direct versus representative democracy.", "Participation crisis debate.", "Extensions of the franchise.", "Rights in the UK."], [("Direct democracy", "Citizens make decisions themselves, e.g. referendums."), ("Representative democracy", "Citizens elect representatives to decide for them."), ("Franchise", "The right to vote.")], (1, 1, "What is representative democracy?", ["Electing representatives to make decisions."]), "Evaluate whether the UK suffers from a participation crisis.")
p("elections-and-voting", "UK electoral systems and voting behaviour.", ["FPTP, AMS, STV, supplementary vote.", "Referendums.", "Voting behaviour: class, age, region, media, valence."], [("First past the post", "A plurality system where the candidate with most votes wins."), ("Proportional representation", "A system where seats match vote share.")], (1, 1, "Which system elects the House of Commons?", ["First past the post."]), "Evaluate whether FPTP should be replaced.")
p("political-parties", "Party functions, ideas and funding, and the UK party system.", ["Functions of parties.", "Conservative, Labour, Liberal Democrats and minor parties.", "Two-party versus multi-party systems.", "Party funding."], [("Party system", "The number and relative strength of parties."), ("Manifesto", "A party's policy commitments.")], (1, 1, "What is a manifesto?", ["A party's policy commitments."]), "Evaluate whether the UK still has a two-party system.")
p("pressure-groups", "Pressure groups, think tanks, lobbyists and their influence.", ["Insider and outsider groups.", "Methods and influence.", "Pluralism and elitism."], [("Insider group", "A group with access to decision-makers."), ("Pluralism", "Power spread among many groups.")], (1, 1, "What is an insider group?", ["A pressure group with close access to government."]), "Evaluate whether pressure groups strengthen UK democracy.")
p("the-uk-constitution", "The nature and sources of the UK constitution and reforms since 1997.", ["Uncodified, flexible, unitary.", "Sources: statute, common law, conventions, authoritative works, treaties.", "Devolution, HRA, Supreme Court."], [("Uncodified constitution", "A constitution not in a single document."), ("Parliamentary sovereignty", "Parliament can make or unmake any law."), ("Devolution", "Transfer of power from central government to regions.")], (1, 1, "Give one source of the UK constitution.", ["Statute law / common law / conventions / authoritative works / treaties."]), "Evaluate whether the UK constitution should be codified.")
p("parliament", "The structure, roles and powers of the Commons and Lords, and scrutiny of the executive.", ["Legislation process.", "Select committees, PMQs.", "Backbenchers and opposition."], [("Select committee", "A committee scrutinising government departments."), ("Backbencher", "An MP without a government or shadow role.")], (1, 1, "What is a select committee?", ["A committee that scrutinises a government department."]), "Evaluate how effectively Parliament scrutinises the executive.")
p("pm-and-the-executive", "The Prime Minister, Cabinet, ministerial responsibility and power.", ["Collective and individual ministerial responsibility.", "PM powers: patronage, policy.", "Presidentialism debate."], [("Collective responsibility", "Ministers must publicly support Cabinet decisions."), ("Royal prerogative", "Powers exercised by the PM in the monarch's name.")], (1, 1, "What is collective responsibility?", ["Ministers must publicly support Cabinet decisions."]), "Evaluate whether the PM has become presidential.")
p("the-supreme-court", "The Supreme Court, judicial independence and neutrality, and rights.", ["Created 2009.", "Judicial review and ultra vires.", "Independence and neutrality."], [("Judicial review", "Courts checking if public bodies acted lawfully."), ("Ultra vires", "Acting beyond legal powers.")], (1, 1, "When was the UK Supreme Court created?", ["2009."]), "Evaluate the Supreme Court's influence on government.")
p("us-constitution-and-federalism", "The US Constitution, its principles and federalism.", ["Codified, entrenched, separation of powers, checks and balances.", "Amendment process.", "Federalism and states' rights."], [("Federalism", "Power shared between national and state governments."), ("Entrenched", "Protected by a difficult amendment process.")], (1, 1, "What is federalism?", ["Sharing power between national and state governments."]), "Evaluate whether the US Constitution is too hard to amend.")
p("us-institutions", "Congress, the presidency and the Supreme Court.", ["Congress: House and Senate powers.", "Presidential powers and limits.", "Supreme Court: judicial review, appointments."], [("Filibuster", "Prolonged debate in the Senate to delay a vote."), ("Executive order", "A presidential directive with legal force.")], (1, 1, "What is a filibuster?", ["Delaying a Senate vote by prolonged debate."]), "Evaluate the claim that the US president is an imperial president.")
p("liberalism", "Core liberal ideas, classical and modern liberalism, and key thinkers.", ["Individualism, freedom, reason, equality, liberal democracy.", "Classical (Locke, Mill) and modern (Rawls, Friedan).", "Negative and positive freedom."], [("Negative freedom", "Freedom from interference."), ("Positive freedom", "Freedom to achieve one's potential.")], (1, 1, "Which thinker wrote about a 'veil of ignorance'?", ["John Rawls."]), "To what extent do liberals agree about the role of the state?")
p("conservatism", "Core conservative ideas, traditional, one-nation and New Right conservatism.", ["Pragmatism, tradition, human imperfection, organic society, paternalism.", "Burke, Hobbes, Oakeshott, Rand, Nozick."], [("Pragmatism", "Basing decisions on practical outcomes rather than ideology."), ("Paternalism", "The idea that those in power have a duty to look after others.")], (1, 1, "Which thinker is associated with organic society and tradition?", ["Edmund Burke."]), "To what extent is conservatism a coherent ideology?")
p("socialism", "Core socialist ideas: collectivism, common humanity, equality, social class, workers' control.", ["Revolutionary, social democratic and third way socialism.", "Marx and Engels, Webb, Luxemburg, Crosland, Giddens."], [("Collectivism", "Prioritising the group over the individual."), ("Social democracy", "Reforming capitalism to achieve greater equality.")], (1, 1, "Name a socialist thinker.", ["Marx / Engels / Webb / Luxemburg / Crosland / Giddens."]), "To what extent do socialists agree on equality?")
print("social sciences done")
