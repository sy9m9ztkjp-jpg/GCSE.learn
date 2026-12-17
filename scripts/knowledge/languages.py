from kb import write
# (English, French, Spanish, German)
V = {
"identity-and-relationships": ("Identity and relationships with others", [
 ("my family", "ma famille", "mi familia", "meine Familie"), ("my brother", "mon frère", "mi hermano", "mein Bruder"), ("my sister", "ma sœur", "mi hermana", "meine Schwester"),
 ("my best friend (female)", "ma meilleure amie", "mi mejor amiga", "meine beste Freundin"), ("to get on well with", "s'entendre bien avec", "llevarse bien con", "sich gut verstehen mit"),
 ("to argue", "se disputer", "discutir", "sich streiten"), ("kind", "gentil", "amable", "nett"), ("funny", "drôle", "gracioso", "lustig"), ("annoying", "énervant", "molesto", "nervig"),
 ("to trust", "faire confiance à", "confiar en", "vertrauen"), ("the wedding", "le mariage", "la boda", "die Hochzeit"), ("tall", "grand", "alto", "groß")],
 [("I get on well with my sister because she is kind.", "Je m'entends bien avec ma sœur parce qu'elle est gentille.", "Me llevo bien con mi hermana porque es amable.", "Ich verstehe mich gut mit meiner Schwester, weil sie nett ist."),
  ("Sometimes I argue with my brother.", "Parfois je me dispute avec mon frère.", "A veces discuto con mi hermano.", "Manchmal streite ich mich mit meinem Bruder.")]),
"healthy-living": ("Healthy living and lifestyle", [
 ("healthy", "sain", "sano", "gesund"), ("unhealthy", "malsain", "malsano", "ungesund"), ("to eat", "manger", "comer", "essen"), ("to drink", "boire", "beber", "trinken"),
 ("vegetables", "les légumes", "las verduras", "das Gemüse"), ("fruit", "les fruits", "la fruta", "das Obst"), ("to sleep", "dormir", "dormir", "schlafen"), ("to smoke", "fumer", "fumar", "rauchen"),
 ("sport", "le sport", "el deporte", "der Sport"), ("stress", "le stress", "el estrés", "der Stress"), ("to avoid", "éviter", "evitar", "vermeiden"), ("sugar", "le sucre", "el azúcar", "der Zucker")],
 [("To stay healthy, I eat fruit and vegetables.", "Pour rester en forme, je mange des fruits et des légumes.", "Para mantenerme sano, como fruta y verduras.", "Um gesund zu bleiben, esse ich Obst und Gemüse."),
  ("I never smoke because it is bad for your health.", "Je ne fume jamais parce que c'est mauvais pour la santé.", "Nunca fumo porque es malo para la salud.", "Ich rauche nie, weil es schlecht für die Gesundheit ist.")]),
"education-and-work": ("Education and work", [
 ("school", "l'école (f)", "el colegio", "die Schule"), ("subject", "la matière", "la asignatura", "das Fach"), ("homework", "les devoirs", "los deberes", "die Hausaufgaben"), ("teacher", "le professeur", "el profesor", "der Lehrer"),
 ("uniform", "l'uniforme (m)", "el uniforme", "die Uniform"), ("exam", "l'examen (m)", "el examen", "die Prüfung"), ("job", "le travail", "el trabajo", "der Job / die Arbeit"), ("to earn money", "gagner de l'argent", "ganar dinero", "Geld verdienen"),
 ("university", "l'université (f)", "la universidad", "die Universität"), ("in the future", "à l'avenir", "en el futuro", "in Zukunft"), ("difficult", "difficile", "difícil", "schwierig"), ("useful", "utile", "útil", "nützlich")],
 [("My favourite subject is maths because it is useful.", "Ma matière préférée est les maths parce que c'est utile.", "Mi asignatura favorita son las matemáticas porque son útiles.", "Mein Lieblingsfach ist Mathe, weil es nützlich ist."),
  ("In the future I would like to go to university.", "À l'avenir, je voudrais aller à l'université.", "En el futuro me gustaría ir a la universidad.", "In Zukunft möchte ich auf die Universität gehen.")]),
"free-time": ("Free-time activities", [
 ("to play football", "jouer au foot", "jugar al fútbol", "Fußball spielen"), ("to listen to music", "écouter de la musique", "escuchar música", "Musik hören"), ("to read", "lire", "leer", "lesen"), ("to go out", "sortir", "salir", "ausgehen"),
 ("the cinema", "le cinéma", "el cine", "das Kino"), ("the weekend", "le week-end", "el fin de semana", "das Wochenende"), ("to watch TV", "regarder la télé", "ver la tele", "fernsehen"), ("to swim", "nager", "nadar", "schwimmen"),
 ("film", "le film", "la película", "der Film"), ("boring", "ennuyeux", "aburrido", "langweilig"), ("fun", "amusant", "divertido", "lustig / spaßig"), ("often", "souvent", "a menudo", "oft")],
 [("At the weekend I often go to the cinema with my friends.", "Le week-end, je vais souvent au cinéma avec mes amis.", "El fin de semana voy a menudo al cine con mis amigos.", "Am Wochenende gehe ich oft mit meinen Freunden ins Kino."),
  ("Last Saturday I played football.", "Samedi dernier, j'ai joué au foot.", "El sábado pasado jugué al fútbol.", "Letzten Samstag habe ich Fußball gespielt.")]),
"customs-and-festivals": ("Customs, festivals and celebrations", [
 ("Christmas", "Noël", "la Navidad", "Weihnachten"), ("birthday", "l'anniversaire (m)", "el cumpleaños", "der Geburtstag"), ("party", "la fête", "la fiesta", "die Party"), ("present (gift)", "le cadeau", "el regalo", "das Geschenk"),
 ("to celebrate", "fêter / célébrer", "celebrar", "feiern"), ("New Year", "le Nouvel An", "el Año Nuevo", "das Neujahr / Silvester"), ("tradition", "la tradition", "la tradición", "die Tradition"), ("fireworks", "le feu d'artifice", "los fuegos artificiales", "das Feuerwerk"),
 ("cake", "le gâteau", "la tarta", "der Kuchen"), ("family meal", "le repas en famille", "la comida familiar", "das Familienessen"), ("to dance", "danser", "bailar", "tanzen"), ("Easter", "Pâques", "la Semana Santa / Pascua", "Ostern")],
 [("For my birthday I had a party with my family.", "Pour mon anniversaire, j'ai fait une fête avec ma famille.", "Para mi cumpleaños hice una fiesta con mi familia.", "Zu meinem Geburtstag habe ich eine Party mit meiner Familie gemacht."),
  ("At Christmas we eat a big meal together.", "À Noël, nous mangeons un grand repas ensemble.", "En Navidad comemos una comida grande juntos.", "Zu Weihnachten essen wir zusammen ein großes Essen.")]),
"celebrity-culture": ("Celebrity culture", [
 ("famous", "célèbre", "famoso", "berühmt"), ("singer", "le chanteur / la chanteuse", "el cantante / la cantante", "der Sänger / die Sängerin"), ("actor", "l'acteur (m)", "el actor", "der Schauspieler"), ("role model", "le modèle", "el modelo a seguir", "das Vorbild"),
 ("fan", "le / la fan", "el / la fan", "der Fan"), ("social media", "les réseaux sociaux", "las redes sociales", "die sozialen Medien"), ("rich", "riche", "rico", "reich"), ("to admire", "admirer", "admirar", "bewundern"),
 ("talented", "talentueux", "talentoso", "talentiert"), ("private life", "la vie privée", "la vida privada", "das Privatleben"), ("influencer", "l'influenceur (m)", "el influencer", "der Influencer"), ("fame", "la célébrité", "la fama", "der Ruhm")],
 [("I admire this singer because she is talented.", "J'admire cette chanteuse parce qu'elle est talentueuse.", "Admiro a esta cantante porque es talentosa.", "Ich bewundere diese Sängerin, weil sie talentiert ist."),
  ("Celebrities should be good role models.", "Les célébrités devraient être de bons modèles.", "Los famosos deberían ser buenos modelos a seguir.", "Promis sollten gute Vorbilder sein.")]),
"travel-and-tourism": ("Travel and tourism", [
 ("holiday", "les vacances", "las vacaciones", "der Urlaub"), ("the beach", "la plage", "la playa", "der Strand"), ("hotel", "l'hôtel (m)", "el hotel", "das Hotel"), ("by plane", "en avion", "en avión", "mit dem Flugzeug"),
 ("abroad", "à l'étranger", "en el extranjero", "im Ausland"), ("to visit", "visiter", "visitar", "besichtigen / besuchen"), ("the mountains", "la montagne", "la montaña", "die Berge"), ("sunny", "ensoleillé", "soleado", "sonnig"),
 ("ticket", "le billet", "el billete", "die Fahrkarte"), ("suitcase", "la valise", "la maleta", "der Koffer"), ("to stay", "rester / loger", "quedarse / alojarse", "bleiben / übernachten"), ("museum", "le musée", "el museo", "das Museum")],
 [("Last summer I went to Spain by plane.", "L'été dernier, je suis allé(e) en Espagne en avion.", "El verano pasado fui a España en avión.", "Letzten Sommer bin ich mit dem Flugzeug nach Spanien geflogen."),
  ("We stayed in a hotel near the beach.", "Nous avons logé dans un hôtel près de la plage.", "Nos alojamos en un hotel cerca de la playa.", "Wir haben in einem Hotel in der Nähe vom Strand übernachtet.")]),
"media-and-technology": ("Media and technology", [
 ("mobile phone", "le portable", "el móvil", "das Handy"), ("computer", "l'ordinateur (m)", "el ordenador", "der Computer"), ("the internet", "Internet (m)", "internet", "das Internet"), ("to send", "envoyer", "enviar", "schicken"),
 ("message", "le message", "el mensaje", "die Nachricht"), ("screen", "l'écran (m)", "la pantalla", "der Bildschirm"), ("to download", "télécharger", "descargar", "herunterladen"), ("dangerous", "dangereux", "peligroso", "gefährlich"),
 ("addicted", "accro", "adicto", "süchtig"), ("cyberbullying", "le cyberharcèlement", "el ciberacoso", "das Cybermobbing"), ("to chat", "bavarder / tchatter", "chatear", "chatten"), ("video game", "le jeu vidéo", "el videojuego", "das Computerspiel")],
 [("I use my mobile phone to send messages to my friends.", "J'utilise mon portable pour envoyer des messages à mes amis.", "Uso mi móvil para enviar mensajes a mis amigos.", "Ich benutze mein Handy, um meinen Freunden Nachrichten zu schicken."),
  ("The internet can be dangerous.", "Internet peut être dangereux.", "Internet puede ser peligroso.", "Das Internet kann gefährlich sein.")]),
"environment-and-where-people-live": ("The environment and where people live", [
 ("town", "la ville", "la ciudad", "die Stadt"), ("countryside", "la campagne", "el campo", "das Land"), ("house", "la maison", "la casa", "das Haus"), ("pollution", "la pollution", "la contaminación", "die Verschmutzung"),
 ("to recycle", "recycler", "reciclar", "recyceln"), ("rubbish", "les déchets", "la basura", "der Müll"), ("public transport", "les transports en commun", "el transporte público", "die öffentlichen Verkehrsmittel"), ("climate change", "le changement climatique", "el cambio climático", "der Klimawandel"),
 ("to protect", "protéger", "proteger", "schützen"), ("quiet", "tranquille", "tranquilo", "ruhig"), ("noisy", "bruyant", "ruidoso", "laut"), ("the planet", "la planète", "el planeta", "der Planet")],
 [("I live in a quiet town in the north of England.", "J'habite dans une ville tranquille dans le nord de l'Angleterre.", "Vivo en una ciudad tranquila en el norte de Inglaterra.", "Ich wohne in einer ruhigen Stadt im Norden Englands."),
  ("We must recycle to protect the planet.", "Nous devons recycler pour protéger la planète.", "Debemos reciclar para proteger el planeta.", "Wir müssen recyceln, um den Planeten zu schützen.")]),
}
G = {
 "french": ("French", [("Present tense", ["Regular -er verbs: je joue, tu joues, il/elle joue, nous jouons, vous jouez, ils/elles jouent.", "Key irregulars: être (je suis), avoir (j'ai), aller (je vais), faire (je fais)."]),
   ("Past tense (passé composé)", ["avoir + past participle: j'ai mangé.", "être with movement verbs (DR MRS VANDERTRAMP) and reflexives: je suis allé(e)."]),
   ("Future and conditional", ["Near future: je vais + infinitive.", "Simple future: je jouerai. Conditional: je voudrais, j'aimerais."]),
   ("Other essentials", ["Negatives: ne... pas, ne... jamais, ne... plus.", "Adjectives agree and usually follow the noun.", "Opinions: à mon avis, je pense que, parce que, car."])],
   [("je suis allé", "I went"), ("j'ai mangé", "I ate"), ("je vais jouer", "I am going to play"), ("je voudrais", "I would like"), ("à mon avis", "in my opinion"), ("ne... jamais", "never"), ("il y a", "there is / there are"), ("je pense que", "I think that")]),
 "spanish": ("Spanish", [("Present tense", ["Regular -ar verbs: hablo, hablas, habla, hablamos, habláis, hablan.", "Key irregulars: ser (soy), estar (estoy), ir (voy), tener (tengo), hacer (hago)."]),
   ("Past tenses", ["Preterite for completed actions: fui, comí, jugué.", "Imperfect for descriptions and habits: era, iba, jugaba."]),
   ("Future and conditional", ["Near future: voy a + infinitive.", "Simple future: jugaré. Conditional: me gustaría."]),
   ("Other essentials", ["Ser for permanent traits, estar for location and temporary states.", "Adjectives agree and usually follow the noun.", "Opinions: en mi opinión, creo que, porque."])],
   [("fui", "I went"), ("comí", "I ate"), ("voy a jugar", "I am going to play"), ("me gustaría", "I would like"), ("en mi opinión", "in my opinion"), ("nunca", "never"), ("hay", "there is / there are"), ("creo que", "I think that")]),
 "german": ("German", [("Present tense and word order", ["Regular verbs: ich spiele, du spielst, er/sie spielt, wir spielen, ihr spielt, sie spielen.", "Verb second: the verb is the second idea (Am Wochenende spiele ich Fußball).", "weil sends the verb to the end (weil es nützlich ist)."]),
   ("Past tense", ["Perfect tense: haben/sein + past participle at the end (ich habe gespielt, ich bin gefahren).", "Imperfect for common verbs: ich war, ich hatte, es gab."]),
   ("Future and conditional", ["Future: werden + infinitive at the end (ich werde spielen).", "Conditional: ich möchte, ich würde gern."]),
   ("Other essentials", ["Cases: nominative, accusative, dative; articles change (der/den/dem).", "Capital letters for all nouns.", "Opinions: meiner Meinung nach, ich finde, ich denke, dass."])],
   [("ich bin gefahren", "I went (travelled)"), ("ich habe gegessen", "I ate"), ("ich werde spielen", "I will play"), ("ich möchte", "I would like"), ("meiner Meinung nach", "in my opinion"), ("nie", "never"), ("es gibt", "there is / there are"), ("ich denke, dass", "I think that")]),
}
IDX = {"french": 1, "spanish": 2, "german": 3}
for lang, i in IDX.items():
    name = G[lang][0]
    for topic, (title, words, sentences) in V.items():
        terms = [(w[i], w[0]) for w in words]
        qs = [(1, 1, f"Translate into {name}: \"{w[0]}\".", [w[i]]) for w in words[:6]]
        qs += [(2, 2, f"Translate into {name}: \"{s[0]}\"", [f"Accurate translation, e.g. {s[i]}", "Correct verb forms and word order."]) for s in sentences]
        qs += [(2, 2, f"Translate into English: \"{s[i]}\"", [s[0], "Meaning fully and accurately conveyed."]) for s in sentences]
        qs += [(3, 6, f"Write about 50 words in {name} about {title.lower()}. Include an opinion and a past-tense sentence.", ["Relevant content covering the topic.", "Opinions given with reasons.", "A correct past-tense verb.", "Varied vocabulary from the topic.", "Accurate spelling and agreement.", "Linking words (and, but, because)."])]
        write(lang, topic, f"Key {name} vocabulary and phrases for {title.lower()}, with sentences to translate both ways. Learn the words, then practise using them in full sentences with opinions and different tenses.",
              [("Useful sentences", [f"{s[i]} ({s[0]})" for s in sentences]), ("How to use this topic", ["Give opinions with reasons.", "Use at least three tenses in speaking and writing: past, present and future.", "Learn the gender of nouns with their article."])],
              terms, qs, termStyle="translate", title=title)
    sections, gterms = G[lang][1], G[lang][2]
    write(lang, "grammar", f"The {name} grammar you need for the GCSE: tenses, word order, negatives, agreement and opinion phrases.", sections, gterms,
          [(1, 1, f"Translate into English: \"{gterms[0][0]}\".", [gterms[0][1]]), (1, 1, f"Translate into {name}: \"I would like\".", [gterms[3][0]]),
           (2, 2, f"Translate into {name}: \"In my opinion, maths is useful.\"", [f"Correct opinion phrase: {gterms[4][0]}.", "Correct word order and adjective."]),
           (3, 4, f"Write two {name} sentences about last weekend and next weekend.", ["Correct past tense.", "Correct future tense.", "Time expressions.", "Accurate spelling and word order."])],
          termStyle="translate", title="Grammar essentials")
print("languages done")
