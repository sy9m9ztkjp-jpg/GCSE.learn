from kb import write
def mk(S):
    def k(t, s, pts, terms, qs, tip=None, h="Key ideas"): write(S, t, s, [(h, pts)], terms, qs, tip=tip)
    return k

k = mk("art-design")
k("assessment-objectives", "Every piece of GCSE Art and Design is marked against four equally weighted assessment objectives (AOs). Your portfolio and exam work should show all four.",
 ["AO1 Develop: develop ideas through investigations, informed by contextual and other sources.", "AO2 Refine: refine work by exploring ideas and experimenting with media, materials, techniques and processes.", "AO3 Record: record ideas, observations and insights relevant to your intentions, in visual and other forms.", "AO4 Present: present a personal and meaningful response that realises your intentions and links to contextual sources.", "Each AO is worth 25%, so a beautiful final piece alone can't get top marks."],
 [("AO1", "Developing ideas through investigation, informed by artists and other sources."), ("AO2", "Refining work by experimenting with media, materials and techniques."), ("AO3", "Recording ideas, observations and insights."), ("AO4", "Presenting a personal, meaningful final response."), ("Annotation", "Written notes that explain your thinking and decisions.")],
 [(1, 1, "Which assessment objective covers experimenting with media and techniques?", ["AO2."]),
  (2, 4, "Explain why the journey in your sketchbook matters as much as your final piece.", ["All four AOs carry equal weight.", "AO1-AO3 are shown through research, experiments and recording.", "Examiners look for development of ideas over time.", "A final piece alone only fully covers AO4."])],
 tip="Label each sketchbook page in your head with the AO it shows best. If one AO is thin, plan a page to fix it.")
k("formal-elements", "The formal elements are the building blocks of art: line, tone, colour, shape, form, pattern and texture. Using their vocabulary makes annotation precise.",
 ["Line: outline, contour, hatching and cross-hatching, mark-making.", "Tone: the lightness or darkness of a colour; creates form and mood.", "Colour: primary, secondary, tertiary; complementary and harmonious colours; warm and cool.", "Shape (2D) and form (3D).", "Pattern: repeated elements. Texture: actual or implied surface quality.", "Composition: how elements are arranged, including the rule of thirds and focal point."],
 [("Tone", "The lightness or darkness of something."), ("Complementary colours", "Colours opposite each other on the colour wheel, such as red and green."), ("Composition", "The arrangement of elements in an artwork."), ("Texture", "The surface quality of a work, real or implied."), ("Form", "A three-dimensional shape, or the illusion of one."), ("Focal point", "The area that draws the viewer's eye first.")],
 [(1, 1, "Name the complementary colour of blue.", ["Orange."]), (2, 2, "Give two ways to show tone in a pencil drawing.", ["Hatching / cross-hatching.", "Blending / stippling / varying pressure."])])
k("artists-and-contextual-sources", "Researching artists, designers and craftspeople shows how others have tackled similar ideas, and inspires your own work (AO1).",
 ["Choose sources that genuinely link to your theme.", "Analyse rather than describe: content, form, process, mood.", "Make studies in the artist's style, then move on to your own ideas.", "Use galleries, books and primary visits as well as the internet.", "Always say how the source influenced your next step."],
 [("Contextual source", "Work by others, or a culture or period, that informs your own work."), ("Artist study", "A piece made to understand another artist's techniques."), ("Critical analysis", "Explaining how and why an artwork works, not just what it shows.")],
 [(2, 4, "Describe how to write a strong artist analysis.", ["Content: what the work shows.", "Form: use of formal elements and composition.", "Process: materials and techniques.", "Mood: and how it links to your own ideas."])])
k("recording-and-drawing", "Recording (AO3) means capturing observations and ideas through drawing, photography, notes and other means.",
 ["Primary sources: things you observe directly. Secondary sources: images by others.", "Observational drawing builds accuracy and confidence.", "Take your own photographs for original reference.", "Use varied media and scales to record.", "Annotate to show what you notice and intend."],
 [("Primary source", "Something you observe or photograph directly."), ("Secondary source", "An image or object recorded by someone else."), ("Observational drawing", "Drawing from what you see in front of you.")],
 [(1, 1, "What is a primary source?", ["Something you observe or photograph directly yourself."])])
k("developing-ideas-and-experimenting", "Development and refinement (AO1, AO2) show how ideas grow: experimenting with media, trying alternatives and reviewing what works.",
 ["Try several compositions and media before deciding.", "Refine: improve an idea step by step based on what you learn.", "Review experiments honestly in annotation.", "Link experiments to your research and intentions.", "Mock-ups and maquettes test final ideas."],
 [("Refinement", "Improving work step by step through experimentation."), ("Maquette", "A small model of a planned sculpture."), ("Mock-up", "A trial version of a final piece.")],
 [(2, 3, "Explain how to show refinement in a sketchbook.", ["Show several versions of an idea.", "Explain what changed and why.", "Show progress towards the final outcome."])])
k("media-and-techniques", "Confident, skilful use of a range of media and processes, from paint and print to photography and digital work.",
 ["Drawing: graphite, charcoal, ink, pastel.", "Painting: watercolour, acrylic, gouache.", "Printmaking: lino, monoprint, collagraph, screen print.", "3D: clay, wire, card, casting.", "Photography and digital editing.", "Mixed media and collage."],
 [("Monoprint", "A print process producing one unique image."), ("Lino print", "A relief print made by carving into linoleum."), ("Collage", "Artwork made by sticking materials onto a surface."), ("Mixed media", "Combining different materials in one artwork.")],
 [(1, 1, "Which printmaking process produces a single unique print?", ["Monoprinting."])])
k("final-outcomes", "The final outcome (AO4) is a personal, meaningful response that realises your intentions and connects to your research.",
 ["Plan the final piece using your best experiments.", "Make sure it clearly links to your sources and ideas.", "Present work carefully: mount, photograph and order your portfolio.", "Evaluate the final piece and what you would change."],
 [("Final outcome", "The finished piece that realises your intentions."), ("Personal response", "Work that shows your own ideas rather than copying sources."), ("Evaluation", "Reflecting on how well a piece meets its intentions.")],
 [(2, 2, "Give two features of a strong final outcome.", ["Personal and meaningful.", "Clearly links to research and development."])])
k("externally-set-assignment", "The exam (40%): the board releases a paper of starting points in January. You prepare, then make your final outcome in 10 hours of supervised time.",
 ["Choose one starting point and research it fully in the preparatory period.", "Cover all four AOs in your preparation.", "Plan materials and timing for the 10 hours.", "Work in the 10 hours must be your own and unaided."],
 [("Externally set assignment", "The exam component with a board-set starting point."), ("Preparatory period", "The weeks before the supervised time, used for research and development."), ("Supervised time", "The 10 hours in which you make your final piece under exam conditions.")],
 [(1, 1, "How many hours of supervised time are there in the externally set assignment?", ["10 hours."])])

k = mk("design-technology")
k("new-and-emerging-technologies", "How technology changes industry, enterprise, people and the environment: automation, CAD/CAM, sustainability and production methods.",
 ["Automation and robotics improve speed and consistency but can replace jobs.", "CAD/CAM: computer-aided design and manufacture.", "Lean manufacturing and just-in-time reduce waste.", "Sustainability: finite and non-finite resources; the 6 Rs (reduce, reuse, recycle, refuse, rethink, repair).", "Planned obsolescence; ethical and cultural issues.", "Scales of production: one-off, batch, mass, continuous."],
 [("CAD", "Computer-aided design."), ("CAM", "Computer-aided manufacture."), ("Planned obsolescence", "Designing products to have a limited lifespan."), ("Batch production", "Making a set number of identical products."), ("Finite resource", "A resource that will run out, such as oil."), ("Just-in-time", "Ordering materials only as they are needed.")],
 [(1, 1, "What does CAM stand for?", ["Computer-aided manufacture."]), (2, 4, "Explain two advantages of using CAD.", ["Designs can be changed quickly.", "Explained.", "Accurate / can test virtually / share designs easily.", "Explained."]), (3, 6, "Evaluate the impact of automation on manufacturing.", ["Faster production.", "Greater consistency / accuracy.", "Lower long-term costs.", "Job losses / need for new skills.", "High initial investment.", "Balanced judgement."])])
k("energy-and-systems", "Energy generation and storage: fossil fuels, nuclear, renewables, and batteries.",
 ["Fossil fuels: coal, gas, oil; reliable but polluting and finite.", "Nuclear: low carbon, but radioactive waste.", "Renewables: wind, solar, tidal, hydroelectric, biomass.", "Kinetic pumped storage.", "Batteries: alkaline and rechargeable."],
 [("Renewable energy", "Energy from sources that won't run out."), ("Fossil fuel", "A fuel formed from ancient organisms, such as coal."), ("Pumped storage", "Storing energy by pumping water uphill.")],
 [(2, 2, "Give one advantage and one disadvantage of wind power.", ["Advantage: renewable / no emissions in use.", "Disadvantage: unreliable / visual impact / noise."])])
k("materials-and-properties", "Material categories and their working properties.",
 ["Categories: papers and boards, natural and manufactured timbers, metals (ferrous, non-ferrous, alloys), polymers (thermoforming, thermosetting), textiles, smart and composite materials.", "Properties: strength, hardness, toughness, malleability, ductility, elasticity, conductivity.", "Smart materials respond to a stimulus: shape memory alloy, thermochromic pigment, photochromic.", "Composites: carbon fibre, glass-reinforced plastic."],
 [("Malleability", "The ability to be shaped without breaking."), ("Ductility", "The ability to be drawn into a wire."), ("Smart material", "A material that changes in response to a stimulus."), ("Composite", "A material made by combining two or more materials."), ("Thermoforming polymer", "A plastic that can be reheated and reshaped.")],
 [(1, 1, "Name a smart material.", ["Shape memory alloy / thermochromic pigment / photochromic pigment."]), (2, 2, "Explain the difference between thermoforming and thermosetting polymers.", ["Thermoforming can be reheated and reshaped.", "Thermosetting can't be reshaped once set."])])
k("electronic-systems-and-mechanisms", "Systems (input, process, output) and mechanical devices: levers, linkages, cams, gears and pulleys.",
 ["Inputs: sensors such as LDRs and thermistors. Processes: microcontrollers. Outputs: buzzers, LEDs, motors.", "Motion types: linear, rotary, reciprocating, oscillating.", "Levers: first, second and third class; mechanical advantage = load ÷ effort.", "Gears: velocity ratio; cams and followers; pulleys and belts."],
 [("Mechanical advantage", "Load divided by effort."), ("Reciprocating motion", "Backwards and forwards in a straight line."), ("Oscillating motion", "Swinging backwards and forwards in an arc."), ("Microcontroller", "A small programmable computer that processes inputs.")],
 [(2, 2, "A lever lifts a 200 N load with a 50 N effort. Calculate the mechanical advantage.", ["200 ÷ 50.", "4."]), (1, 1, "Name the motion of a pendulum.", ["Oscillating."])])
k("papers-and-boards", "Specialist knowledge of papers and boards: sources, types, properties, stock forms and processes.",
 ["From wood pulp (cellulose fibres); paper weight in gsm.", "Types: bleed-proof, cartridge, layout, tracing; corrugated card, duplex board, foam board, solid white board.", "Processes: die cutting, scoring, laminating, offset lithography printing.", "Finishes: varnishing, embossing, foil blocking."],
 [("gsm", "Grams per square metre, the measure of paper weight."), ("Die cutting", "Cutting card to shape with a sharp metal die."), ("Offset lithography", "A high-volume printing process."), ("Foam board", "Lightweight board with a foam core, used for models.")],
 [(1, 1, "What does gsm measure?", ["Paper weight (grams per square metre)."])])
k("timbers", "Natural and manufactured timbers: sources, properties, stock forms and processes.",
 ["Hardwoods (deciduous): oak, beech, ash, mahogany, balsa.", "Softwoods (coniferous): pine, spruce, larch, cedar.", "Manufactured boards: MDF, plywood, chipboard.", "Seasoning reduces moisture.", "Joints: dowel, mortise and tenon, finger, dovetail; finishes: oil, varnish, wax, paint."],
 [("Hardwood", "Timber from deciduous trees."), ("Softwood", "Timber from coniferous trees."), ("MDF", "Medium-density fibreboard, made from wood fibres and resin."), ("Seasoning", "Drying timber to reduce its moisture content.")],
 [(1, 1, "Is pine a hardwood or a softwood?", ["Softwood."]), (2, 2, "Give two advantages of MDF.", ["Smooth surface / easy to finish.", "Cheap / stable / available in large sheets."])])
k("metals", "Ferrous, non-ferrous metals and alloys: properties and processes.",
 ["Ferrous metals contain iron and rust: mild steel, cast iron, stainless steel.", "Non-ferrous: aluminium, copper, tin, zinc.", "Alloys: brass (copper and zinc), stainless steel.", "Processes: casting, forging, bending, welding, brazing.", "Finishes: galvanising, powder coating, painting."],
 [("Ferrous metal", "A metal containing iron."), ("Alloy", "A mixture of a metal with other elements."), ("Galvanising", "Coating steel in zinc to prevent rust.")],
 [(1, 1, "Which metals make brass?", ["Copper and zinc."])])
k("polymers", "Thermoforming and thermosetting polymers: sources, properties and processes.",
 ["Most polymers come from crude oil.", "Thermoforming: acrylic, HIPS, PVC, PET, polypropylene.", "Thermosetting: epoxy resin, melamine formaldehyde, polyester resin.", "Processes: injection moulding, vacuum forming, extrusion, blow moulding, line bending, laser cutting."],
 [("Injection moulding", "Forcing molten plastic into a mould."), ("Vacuum forming", "Heating a plastic sheet and sucking it over a mould."), ("Acrylic", "A rigid, hard thermoforming polymer.")],
 [(1, 1, "Name a process for making hollow plastic bottles.", ["Blow moulding."])])
k("textiles", "Natural, synthetic, blended and mixed fibres; fabrics and processes.",
 ["Natural fibres: cotton, wool, silk. Synthetic: polyester, polyamide (nylon), elastane.", "Woven, knitted and non-woven fabrics.", "Blending fibres combines properties.", "Processes: cutting, seams, printing, dyeing."],
 [("Blended fibre", "A yarn made by mixing two or more fibres."), ("Non-woven fabric", "Fabric made by bonding fibres, such as felt."), ("Elastane", "A stretchy synthetic fibre.")],
 [(1, 1, "Name a natural fibre from an animal.", ["Wool / silk."])])
k("designing-principles", "How designers investigate, generate, develop and communicate ideas.",
 ["Primary and secondary research; user-centred design.", "Design specification.", "Iterative design: design, make, test, evaluate.", "Communication: sketches, CAD, orthographic and isometric drawing, models.", "Work of other designers (e.g. Dyson, Alessi)."],
 [("Iterative design", "Repeatedly designing, testing and improving."), ("Design specification", "A list of requirements the product must meet."), ("Orthographic drawing", "A drawing showing an object from front, side and top views.")],
 [(2, 3, "Explain the iterative design process.", ["Design and make a prototype.", "Test and evaluate it.", "Improve it and repeat."])])
k("making-principles", "Selecting materials, accurate making, tolerances, quality control and safe working.",
 ["Select materials by function, aesthetics, cost, availability, environment.", "Tolerances and accuracy; jigs, templates, patterns.", "Quality control and assurance.", "Health and safety: PPE, risk assessment."],
 [("Tolerance", "The allowable variation in a measurement."), ("Jig", "A device that guides a tool for repeated accurate making."), ("Quality control", "Checking products against a standard.")],
 [(1, 1, "What is a tolerance?", ["The allowable variation in a measurement."])])
k("nea-design-and-make", "The NEA (50%): a substantial design-and-make project responding to a board-set context, with a portfolio of about 20 A3 pages.",
 ["Investigate the context and client.", "Write a specification.", "Generate and develop ideas, including modelling.", "Make a high-quality prototype.", "Test and evaluate against the specification."],
 [("Prototype", "A working model of a product."), ("Client", "The person the product is designed for."), ("Context", "The situation or problem the design responds to.")],
 [(2, 2, "Give two ways to evaluate a prototype.", ["Test against the specification.", "Get feedback from the client / user."])])

k = mk("drama")
k("theatre-roles-and-terminology", "Knowing who does what in theatre and the vocabulary of staging.",
 ["Roles: playwright, director, actor, designer (set, costume, lighting, sound), stage manager, technician.", "Stage types: proscenium arch, thrust, in the round, traverse, end on, promenade.", "Stage positions: upstage, downstage, stage left and right (from the actor's view).", "Other terms: apron, wings, flies, fourth wall."],
 [("Proscenium arch", "A stage framed by an arch, with the audience facing it."), ("Theatre in the round", "Audience on all sides of the stage."), ("Thrust stage", "A stage with the audience on three sides."), ("Traverse", "A stage with the audience on two facing sides."), ("Downstage", "The part of the stage nearest the audience.")],
 [(1, 1, "On which stage type is the audience on three sides?", ["Thrust stage."]), (2, 4, "Give one advantage and one disadvantage of theatre in the round.", ["Advantage: intimate / everyone close to the action.", "Explained.", "Disadvantage: actors' backs to some of the audience / limited set.", "Explained."])])
k("staging-and-design", "How design elements create meaning: set, costume, lighting, sound and props.",
 ["Set: naturalistic or abstract; levels; materials; colour.", "Costume: period, status, character, colour, fabric.", "Lighting: colour, intensity, angle, gobos, spotlights, washes.", "Sound: diegetic and non-diegetic, live or recorded, underscoring."],
 [("Gobo", "A stencil in a light that projects a pattern."), ("Diegetic sound", "Sound that characters can hear in the world of the play."), ("Naturalistic set", "A set that looks like real life."), ("Wash", "Even light over a large area of stage.")],
 [(1, 1, "What is a gobo?", ["A stencil placed in a light to project a pattern."]), (2, 4, "Explain how lighting could create tension in a scene.", ["Low intensity / shadows.", "Colour, e.g. cold blue or red.", "Tight spotlight isolating a character.", "Sudden change / flicker."])])
k("studying-a-set-text", "Exploring a set play as a performer, director and designer, and its context.",
 ["Know plot, characters, themes and context.", "Explain how you would perform a line: voice (pitch, pace, pause, tone, volume) and physicality (gesture, posture, facial expression, movement).", "Explain design choices and their intended effect on the audience.", "Always link to the extract and the whole play."],
 [("Vocal skills", "Pitch, pace, pause, tone, volume, emphasis and accent."), ("Physical skills", "Gesture, posture, facial expression, movement and stillness."), ("Proxemics", "The use of space between characters to show relationships.")],
 [(2, 3, "Explain how an actor could use vocal skills to show a character's anger.", ["Increased volume.", "Faster pace / sharp tone.", "Emphasis on key words, linked to effect."])])
k("live-theatre-evaluation", "Analysing and evaluating a live production you have seen.",
 ["Make detailed notes straight after seeing the show.", "Describe specific moments precisely.", "Analyse how performance and design created effects.", "Evaluate how successful they were and why."],
 [("Analyse", "Explain how something works and the effect it creates."), ("Evaluate", "Judge how successful something was."), ("Moment", "A specific point in a performance you can describe in detail.")],
 [(3, 6, "Analyse and evaluate how one actor used vocal and physical skills in a live production you saw.", ["Specific moment described.", "Vocal skills analysed.", "Physical skills analysed.", "Effect on the audience.", "Evaluation of success.", "Accurate terminology."])])
k("devising", "Creating original drama from a stimulus, recording the process and evaluating the outcome.",
 ["Respond to a stimulus: poem, picture, music, theme.", "Research, improvise and develop ideas.", "Use structure and techniques: flashback, still image, thought-tracking, narration.", "Write a devising log and evaluation."],
 [("Stimulus", "A starting point for devising."), ("Improvisation", "Making up drama spontaneously."), ("Thought-tracking", "A character speaking their thoughts aloud to the audience."), ("Still image", "A frozen picture showing a moment.")],
 [(1, 1, "What is thought-tracking?", ["A character speaking their private thoughts aloud."])])
k("performing-texts", "Performing extracts from a play to a visiting examiner, either as an actor or a designer.",
 ["Understand the whole play and context.", "Make clear artistic intentions.", "Rehearse lines, blocking and character.", "Perform with control and commitment."],
 [("Blocking", "Planning actors' moves on stage."), ("Artistic intention", "What you aim to communicate to the audience.")],
 [(1, 1, "What is blocking?", ["Planning actors' movements on stage."])])
k("practitioners", "Theatre practitioners whose methods shape performance: Stanislavski, Brecht, Artaud, Berkoff, Frantic Assembly, Kneehigh.",
 ["Stanislavski: naturalism, the magic if, emotion memory, given circumstances.", "Brecht: epic theatre, alienation (Verfremdungseffekt), placards, breaking the fourth wall.", "Artaud: theatre of cruelty, assault on the senses.", "Berkoff: stylised physical theatre.", "Frantic Assembly: physical theatre, chair duets."],
 [("Naturalism", "Theatre that tries to look like real life."), ("Magic if", "Stanislavski's technique: what would I do if I were in this situation?"), ("Epic theatre", "Brecht's style that makes the audience think critically."), ("Physical theatre", "Theatre telling a story mainly through movement.")],
 [(1, 1, "Which practitioner developed the 'magic if'?", ["Stanislavski."]), (2, 2, "Give two Brechtian techniques.", ["Placards / narration.", "Breaking the fourth wall / multi-role / direct address."])])

k = mk("food-nutrition")
k("food-nutrition-and-health", "How diet affects health, and current healthy-eating guidelines such as the Eatwell Guide.",
 ["The Eatwell Guide shows the proportions of food groups for a healthy diet.", "Eight tips for healthy eating, e.g. base meals on starchy carbohydrates, eat at least 5 portions of fruit and vegetables.", "Diet-related problems: obesity, cardiovascular disease, type 2 diabetes, tooth decay, iron-deficiency anaemia, bone health."],
 [("Eatwell Guide", "The UK guide showing the proportions of food groups in a healthy diet."), ("Obesity", "Having excess body fat that may harm health."), ("Cardiovascular disease", "Disease of the heart and blood vessels."), ("Type 2 diabetes", "A condition where the body can't control blood glucose properly.")],
 [(1, 1, "How many portions of fruit and vegetables does the Eatwell Guide recommend a day?", ["At least 5."]), (2, 4, "Explain two ways to reduce the risk of cardiovascular disease through diet.", ["Reduce saturated fat.", "Explained.", "Reduce salt / increase fibre.", "Explained."])])
k("macronutrients", "Protein, fat and carbohydrate: functions, sources and effects of deficiency and excess.",
 ["Protein: growth, repair, energy. HBV (all essential amino acids) and LBV; protein complementation.", "Fat: energy, insulation, fat-soluble vitamins. Saturated and unsaturated.", "Carbohydrate: main energy source. Sugars and starches; dietary fibre aids digestion."],
 [("HBV protein", "High biological value protein, containing all essential amino acids."), ("Protein complementation", "Combining LBV proteins to provide all essential amino acids."), ("Saturated fat", "Fat mostly from animal sources, solid at room temperature."), ("Dietary fibre", "Carbohydrate that can't be digested, which helps prevent constipation.")],
 [(1, 1, "Give the main function of carbohydrate.", ["To provide energy."]), (2, 2, "Give an example of protein complementation.", ["Beans on toast / rice and dal.", "Combining LBV proteins to give all essential amino acids."])])
k("micronutrients", "Vitamins and minerals: functions, sources and deficiencies.",
 ["Fat-soluble vitamins: A, D, E, K. Water-soluble: B group, C.", "Vitamin C helps iron absorption; deficiency causes scurvy.", "Vitamin D and calcium for bones; deficiency causes rickets.", "Iron for red blood cells; deficiency causes anaemia.", "Water is essential for hydration."],
 [("Anaemia", "A lack of red blood cells or haemoglobin, often due to iron deficiency."), ("Rickets", "Soft, weak bones in children caused by lack of vitamin D or calcium."), ("Water-soluble vitamin", "A vitamin that dissolves in water and isn't stored, such as vitamin C.")],
 [(1, 1, "Which vitamin helps the body absorb iron?", ["Vitamin C."])])
k("energy-requirements", "Energy needs vary with age, gender and activity. Basal metabolic rate and physical activity level determine needs.",
 ["Energy measured in kilocalories (kcal) or kilojoules (kJ).", "Protein and carbohydrate give 4 kcal/g; fat 9 kcal/g.", "BMR × PAL = estimated energy needs.", "Energy balance: intake equals output."],
 [("BMR", "Basal metabolic rate: energy needed to stay alive at rest."), ("PAL", "Physical activity level."), ("Energy balance", "When energy intake equals energy used.")],
 [(2, 2, "How many kcal are in 10 g of fat?", ["10 × 9.", "90 kcal."])])
k("diet-plans", "Planning balanced diets for different life stages and needs, and calculating nutritional values.",
 ["Life stages: children, teenagers, adults, older people.", "Special needs: pregnancy, vegetarians and vegans, allergies, coeliac disease, lactose intolerance.", "Use nutritional analysis software to check meals."],
 [("Coeliac disease", "An autoimmune condition where gluten damages the gut."), ("Lactose intolerance", "Being unable to digest lactose, the sugar in milk."), ("Vegan", "A person who eats no animal products.")],
 [(2, 3, "Explain how to adapt a recipe for a vegan.", ["Replace meat with plant protein, e.g. tofu or beans.", "Replace dairy with plant alternatives.", "Ensure B12 / iron / calcium sources."])])
k("food-science", "How food changes during preparation and cooking: heat transfer and the functional properties of ingredients.",
 ["Heat transfer: conduction, convection, radiation.", "Protein denaturation and coagulation (e.g. eggs setting).", "Gelatinisation of starch in sauces.", "Dextrinisation (browning of starch) and caramelisation (sugar).", "Raising agents: chemical (baking powder), mechanical (air), biological (yeast).", "Shortening, aeration and plasticity in fats."],
 [("Coagulation", "Proteins setting when heated."), ("Gelatinisation", "Starch granules absorbing liquid and swelling when heated, thickening a sauce."), ("Dextrinisation", "Starch breaking down to dextrin and browning with dry heat."), ("Caramelisation", "Sugar browning when heated."), ("Raising agent", "Something that makes a mixture rise by adding gas.")],
 [(1, 1, "What process thickens a white sauce?", ["Gelatinisation."]), (2, 3, "Explain how yeast makes bread rise.", ["Yeast ferments sugar.", "Produces carbon dioxide gas.", "Gas is trapped by gluten, making dough rise."])])
k("food-safety", "Food spoilage, contamination by microorganisms and safe food handling.",
 ["Microorganisms need warmth, moisture, food, time; the danger zone is 5-63°C.", "Fridge 0-5°C; freezer −18°C; cook to a core temperature of 75°C; reheat once.", "High-risk foods: cooked meat, dairy, eggs, cooked rice.", "Cross-contamination: colour-coded boards, hand washing.", "Use-by and best-before dates."],
 [("Danger zone", "5-63°C, where bacteria grow fastest."), ("Cross-contamination", "Transfer of bacteria from one food or surface to another."), ("Use-by date", "The date after which food may not be safe to eat."), ("High-risk food", "Moist, protein-rich food in which bacteria grow easily.")],
 [(1, 1, "What core temperature should food be cooked to?", ["75°C."]), (2, 2, "Give two ways to prevent cross-contamination.", ["Use separate colour-coded boards.", "Wash hands / store raw meat below cooked food."])])
k("food-choice", "Factors affecting what people eat, food labelling, and British and international cuisines.",
 ["Factors: cost, culture, religion, ethics, health, seasonality, preference.", "Religious rules, e.g. halal, kosher, Hindu vegetarianism.", "Food labelling: traffic light labels, allergens.", "Sensory evaluation: taste testing, star profiles."],
 [("Halal", "Food permitted under Islamic law."), ("Kosher", "Food permitted under Jewish law."), ("Sensory evaluation", "Testing food using the senses, often with a panel."), ("Traffic light label", "Front-of-pack colour coding for fat, sugar and salt.")],
 [(2, 2, "Give two factors that affect food choice.", ["Cost.", "Religion / culture / health / ethics."])])
k("food-provenance", "Where food comes from, environmental impact, sustainability, and food processing.",
 ["Food miles and seasonal food.", "Organic, free-range and intensive farming.", "Food waste and packaging.", "Primary and secondary processing; fortification."],
 [("Food miles", "The distance food travels from producer to consumer."), ("Primary processing", "Turning raw food into food that can be eaten or used, e.g. milling wheat."), ("Fortification", "Adding nutrients to food.")],
 [(1, 1, "What are food miles?", ["The distance food travels from producer to consumer."])])
k("nea-tasks", "Two non-exam tasks: a food investigation (15%) and a food preparation assessment (35%) where you plan and cook three dishes in three hours.",
 ["Investigation: research, hypothesis, experiment, analyse, evaluate.", "Preparation task: research, trial dishes, plan, cook three dishes in 3 hours, evaluate.", "Show a range of technical skills."],
 [("Hypothesis", "A prediction you test in an investigation."), ("Time plan", "A schedule showing the order of tasks, with safety points.")],
 [(2, 2, "Give two things to include in a time plan.", ["Sequenced tasks with timings.", "Food safety / hygiene points."])])
print("batch 1 done")
