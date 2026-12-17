from kb import write
S = "religious-studies"
LV = lambda q: (3, 12, q, ["Clear argument in support, with reasoning.", "Religious teaching or source of authority used accurately.", "A different point of view, with reasoning.", "Second religious or non-religious perspective.", "Evaluation: weighs the arguments rather than just listing them.", "Justified conclusion."])

write(S, "christianity-beliefs-and-teachings",
 "Christians believe in one God who is a Trinity: Father, Son and Holy Spirit. Key beliefs include creation, the incarnation of Jesus, his crucifixion, resurrection and ascension, salvation through grace, and life after death in heaven or hell.",
 [("The nature of God", ["God is omnipotent (all-powerful), omnibenevolent (all-loving) and just.", "The problem of evil asks how a loving, powerful God can allow suffering.", "The Trinity: one God in three persons (the Nicene Creed)."]),
  ("Creation", ["Genesis 1-2: God created the world in six days and rested on the seventh.", "The Word (John 1) and the Spirit were involved in creation.", "Some Christians read Genesis literally; others see it as a symbolic story that fits with science."]),
  ("Jesus Christ and salvation", ["Incarnation: God became human in Jesus.", "Crucifixion, resurrection and ascension show Jesus' victory over sin and death.", "Salvation comes through law, grace and the Spirit; atonement restores the relationship between God and humans.", "Afterlife: judgement, heaven, hell and (for Catholics) purgatory."])],
 [("Omnipotent", "All-powerful."), ("Omnibenevolent", "All-loving and all-good."), ("Trinity", "The Christian belief that God is three persons in one: Father, Son and Holy Spirit."),
  ("Incarnation", "God becoming human in the person of Jesus."), ("Resurrection", "Rising from the dead; Christians believe Jesus rose three days after his crucifixion."),
  ("Atonement", "Restoring the relationship between God and people, through Jesus' death."), ("Salvation", "Being saved from sin and its consequences."), ("Grace", "God's freely given love and help, which people do not earn.")],
 [(1, 1, "Which of these means 'all-powerful'? Give the term.", ["Omnipotent."]),
  (1, 2, "Give two beliefs about the nature of God in Christianity.", ["Omnipotent / omnibenevolent / just.", "One God in three persons (Trinity) / creator."]),
  (2, 4, "Explain two Christian beliefs about the afterlife.", ["People are judged by God after death.", "Developed: those who accept Jesus / live good lives go to heaven.", "Hell is separation from God.", "Developed: Catholics believe in purgatory, where souls are cleansed."]),
  (2, 5, "Explain two Christian teachings about the crucifixion. Refer to a source of authority.", ["Jesus died to atone for humanity's sins.", "Developed: it restores the relationship with God.", "Jesus' death shows God's love / Jesus suffered as a human.", "Developed: God understands human suffering.", "Source of authority, e.g. 'God so loved the world that he gave his only Son' (John 3:16)."]),
  LV("'The resurrection is the most important event in Christianity.' Evaluate this statement.")],
 mistakes=["Writing that the Trinity means three gods: it is one God in three persons."],
 tip="For 5-mark questions, the fifth mark is for a relevant source of authority, such as a Bible verse, creed or Church teaching.")

write(S, "christianity-practices",
 "Christian practices include worship, prayer, the sacraments, pilgrimage, festivals and the work of the Church in the local and worldwide community.",
 [("Worship and prayer", ["Liturgical (set order, e.g. Catholic Mass), non-liturgical (e.g. many Protestant services), informal (e.g. Quaker meetings) and private worship.", "Prayer includes set prayers like the Lord's Prayer and informal prayer."]),
  ("Sacraments", ["Baptism: welcomes a person into the Church; infant or believers' baptism.", "Holy Communion (Eucharist): remembers the Last Supper; beliefs differ about the bread and wine.", "Catholics and Orthodox recognise seven sacraments; most Protestants recognise two."]),
  ("Pilgrimage and festivals", ["Pilgrimage to Lourdes, Iona, Jerusalem or Walsingham.", "Christmas celebrates Jesus' birth; Easter celebrates his resurrection."]),
  ("The Church in the world", ["Food banks, street pastors and missionary work.", "Evangelism spreads the Christian message.", "Christian charities (e.g. Christian Aid, CAFOD, Tearfund) fight poverty."])],
 [("Sacrament", "A religious ceremony through which Christians believe they receive God's grace."), ("Eucharist", "The sacrament remembering the Last Supper using bread and wine; also called Holy Communion or Mass."),
  ("Liturgical worship", "Church services that follow a set structure and set prayers."), ("Pilgrimage", "A journey to a holy place for religious reasons."), ("Evangelism", "Spreading the Christian faith.")],
 [(1, 2, "Give two forms of Christian worship.", ["Liturgical / non-liturgical / informal / private."]),
  (2, 4, "Explain two contrasting Christian beliefs about baptism.", ["Infant baptism: welcomes babies into the Church and removes original sin.", "Developed: parents and godparents make promises on the child's behalf.", "Believers' baptism: only adults who can choose to follow Jesus.", "Developed: often full immersion, as some Baptists practise."]),
  (2, 5, "Explain two ways the Church helps the local community. Refer to a source of authority.", ["Food banks provide food for people in poverty.", "Developed: following Jesus' teaching to love your neighbour.", "Street pastors help vulnerable people at night.", "Developed: shows Christian love in action.", "Source, e.g. the Parable of the Sheep and the Goats (Matthew 25)."]),
  LV("'Pilgrimage is not important for Christians today.' Evaluate this statement.")])

def faith(topic, summary, sections, terms, qs, **kw): write(S, topic, summary, sections, terms, qs, **kw)

faith("islam-beliefs-and-teachings",
 "Muslims believe in one God, Allah (Tawhid), who sent prophets, the last being Muhammad. Sunni Muslims follow the Six Articles of Faith; Shi'a Muslims follow the five roots of Usul ad-Din. Beliefs about angels, predestination and the afterlife (akhirah) shape how Muslims live.",
 [("Key beliefs", ["Tawhid: the oneness of God; shirk (associating partners with God) is the greatest sin.", "Sunni Six Articles of Faith: Tawhid, angels, holy books, prophets, the Day of Judgement, predestination.", "Shi'a Usul ad-Din: Tawhid, Adalat (justice), Nubuwwah (prophethood), Imamate, Mi'ad (the Day of Judgement)."]),
  ("Prophets and books", ["Prophets include Adam, Ibrahim, Musa, Isa and Muhammad, the 'seal of the prophets'.", "Holy books: the Qur'an (the final revelation), the Torah, the Psalms, the Gospel and the Scrolls of Abraham."]),
  ("Afterlife", ["After death everyone will be judged; good deeds lead to paradise (Jannah), bad to hell (Jahannam).", "Predestination (al-Qadr): God knows and controls everything, but humans have free will and responsibility."])],
 [("Tawhid", "The Muslim belief in the oneness of God."), ("Shirk", "Associating anything with God; the greatest sin in Islam."), ("Risalah", "Prophethood: God's communication through prophets."),
  ("Akhirah", "Life after death."), ("Al-Qadr", "Predestination: the belief that God knows and decides everything that will happen."), ("Jannah", "Paradise.")],
 [(1, 1, "What is the Muslim term for the oneness of God?", ["Tawhid."]),
  (1, 2, "Name two prophets in Islam.", ["Any two of Adam, Ibrahim, Musa, Isa, Muhammad (or others)."]),
  (2, 4, "Explain two Muslim beliefs about angels.", ["Angels are made of light and obey God.", "Developed: they have no free will.", "Jibril revealed the Qur'an to Muhammad.", "Developed: Mika'il provides nourishment / angels record deeds."]),
  (2, 5, "Explain two ways belief in akhirah affects Muslims today. Refer to a source of authority.", ["They try to do good deeds and follow the Five Pillars.", "Developed: because they will be judged.", "They accept hardship patiently.", "Developed: trusting reward in paradise.", "Source of authority from the Qur'an or Hadith."]),
  LV("'Predestination means humans cannot be blamed for their actions.' Evaluate this statement.")])

faith("islam-practices",
 "Muslim practices centre on the Five Pillars of Sunni Islam and the Ten Obligatory Acts of Shi'a Islam, plus jihad, festivals and commemorations.",
 [("The Five Pillars", ["Shahadah: the declaration of faith.", "Salah: prayer five times a day, facing Makkah, after wudu (washing).", "Sawm: fasting in daylight hours during Ramadan.", "Zakah: giving 2.5% of savings to the poor.", "Hajj: pilgrimage to Makkah once in a lifetime if able."]),
  ("Other practices", ["Shi'a Ten Obligatory Acts include khums (a 20% tax) and amr bil-maroof (encouraging good).", "Greater jihad is the personal struggle to follow Islam; lesser jihad is the struggle to defend Islam, with strict rules.", "Festivals: Id-ul-Fitr (end of Ramadan), Id-ul-Adha (end of Hajj), Ashura (Shi'a remembrance of Husayn)."])],
 [("Salah", "Prayer five times a day."), ("Sawm", "Fasting during Ramadan."), ("Zakah", "Giving 2.5% of wealth to the poor each year."), ("Hajj", "The pilgrimage to Makkah."), ("Greater jihad", "The personal spiritual struggle to live as a good Muslim.")],
 [(1, 2, "Name two of the Five Pillars.", ["Any two of Shahadah, Salah, Sawm, Zakah, Hajj."]),
  (2, 4, "Explain two reasons why Muslims fast during Ramadan.", ["It is a command in the Qur'an.", "Developed: it is one of the Five Pillars.", "It develops self-discipline and closeness to God.", "Developed: it builds empathy for the poor."]),
  (2, 5, "Explain two ways Muslims prepare for salah. Refer to a source of authority.", ["Wudu: ritual washing.", "Developed: to be spiritually clean before God.", "Facing Makkah (qiblah) on a prayer mat.", "Developed: shows unity of all Muslims.", "Source of authority from the Qur'an or Hadith."]),
  LV("'Hajj is the most important of the Five Pillars.' Evaluate this statement.")])

faith("buddhism-beliefs-and-teachings",
 "Buddhism follows the teachings of Siddhartha Gautama, the Buddha. Key teachings are the Dhamma, the Three Marks of Existence, the Four Noble Truths and the path to enlightenment.",
 [("The Buddha's life", ["Born a prince, sheltered from suffering.", "The Four Sights (old age, illness, death, a holy man) led him to leave home.", "After asceticism failed, he found the Middle Way and gained enlightenment under the Bodhi tree."]),
  ("Teachings", ["Three Marks of Existence: dukkha (suffering), anicca (impermanence), anatta (no fixed self).", "Dependent arising (paticcasamupada): everything depends on other things.", "Four Noble Truths: suffering exists, it is caused by craving (tanha), it can end (nibbana), and the Eightfold Path leads there."])],
 [("Dukkha", "Suffering or unsatisfactoriness."), ("Anicca", "Impermanence: everything changes."), ("Anatta", "No fixed, permanent self."), ("Tanha", "Craving, which causes suffering."), ("Nibbana", "The state of enlightenment where craving and suffering end.")],
 [(1, 2, "Name two of the Three Marks of Existence.", ["Any two of dukkha, anicca, anatta."]),
  (2, 4, "Explain two of the Four Noble Truths.", ["Dukkha: life involves suffering.", "Developed: e.g. illness, ageing and death.", "Samudaya: suffering is caused by craving (tanha).", "Developed: the three poisons of greed, hatred and ignorance."]),
  LV("'The Four Sights are the most important event in the Buddha's life.' Evaluate this statement.")])

faith("buddhism-practices",
 "Buddhist practices include worship (puja), meditation, festivals, and living ethically through the Eightfold Path, the Five Moral Precepts and the six perfections.",
 [("Practices", ["Puja at temples, shrines and in the home, using chanting and offerings.", "Samatha (calming) and vipassana (insight) meditation; metta bhavana (loving-kindness).", "Festivals: Wesak and Parinirvana Day.", "Ethics: karma, compassion (karuna), loving-kindness (metta) and the Five Moral Precepts."])],
 [("Puja", "Worship in Buddhism."), ("Samatha", "Meditation that calms and focuses the mind."), ("Vipassana", "Insight meditation into the true nature of reality."), ("Karma", "The principle that intentional actions have consequences."), ("Metta", "Loving-kindness.")],
 [(1, 2, "Give two types of Buddhist meditation.", ["Samatha / vipassana / metta bhavana / zazen."]),
  (2, 4, "Explain two of the Five Moral Precepts.", ["Avoid harming living beings.", "Developed: shows compassion.", "Avoid taking what is not given.", "Developed: respects others / reduces craving."]),
  LV("'Meditation is the most important Buddhist practice.' Evaluate this statement.")])

faith("judaism-beliefs-and-teachings",
 "Jews believe in one God who is creator, lawgiver and judge. Key beliefs include the covenants with Abraham and Moses, the 613 mitzvot, the sanctity of life and the Messiah.",
 [("Key beliefs", ["God is one (the Shema), creator, lawgiver and judge.", "Shekhinah: God's divine presence.", "Covenant with Abraham (the promised land) and Moses (the Ten Commandments at Sinai).", "The 613 mitzvot guide every part of life; pikuach nefesh lets most laws be broken to save a life."])],
 [("Shema", "The Jewish declaration of faith in one God."), ("Covenant", "A binding agreement between God and the Jewish people."), ("Mitzvot", "Commandments; there are 613 in the Torah."), ("Pikuach nefesh", "The principle that saving a life overrides almost all other laws."), ("Messiah", "The anointed one; many Jews believe he will bring peace in the future.")],
 [(1, 1, "How many mitzvot are in the Torah?", ["613."]),
  (2, 4, "Explain two Jewish beliefs about the covenant at Sinai.", ["God gave Moses the Ten Commandments.", "Developed: Jews agree to follow God's laws.", "It confirmed the special relationship with God.", "Developed: the Torah guides how to live."]),
  LV("'Pikuach nefesh is the most important principle in Judaism.' Evaluate this statement.")])

faith("judaism-practices",
 "Jewish practices include synagogue and home worship, Shabbat, rituals marking life stages, dietary laws and festivals.",
 [("Practices", ["The synagogue is a house of prayer, study and assembly.", "Shabbat begins at sunset on Friday; no work, family meals, prayers.", "Rituals: brit milah, bar and bat mitzvah, marriage, mourning.", "Kashrut dietary laws: kosher food, no mixing of meat and dairy.", "Festivals: Rosh Hashanah, Yom Kippur and Pesach."])],
 [("Shabbat", "The Jewish day of rest, from Friday sunset to Saturday nightfall."), ("Bar mitzvah", "The ceremony when a Jewish boy becomes responsible for keeping the mitzvot, at 13."), ("Kosher", "Food that is allowed under Jewish dietary law."), ("Pesach", "Passover, the festival remembering the Exodus from Egypt.")],
 [(1, 2, "Give two features of a synagogue.", ["Ark (aron hakodesh) / ner tamid / bimah / seats facing Jerusalem."]),
  (2, 4, "Explain two ways Jews celebrate Shabbat.", ["Lighting candles at sunset on Friday.", "Developed: welcomes Shabbat into the home.", "A family meal with challah and kiddush.", "Developed: rest from work, remembering God rested on the seventh day."]),
  LV("'Celebrating festivals is the most important part of Jewish life.' Evaluate this statement.")])

def theme(topic, summary, sections, terms, qs, **kw): write(S, topic, summary, sections, terms, qs, **kw)

theme("relationships-and-families",
 "Religions teach about sex, marriage, divorce, families and gender equality. Views differ between and within religions, and between religious and non-religious people.",
 [("Key issues", ["Many religions teach that sex belongs within marriage; some liberal believers accept sex in a committed relationship.", "Contraception: the Catholic Church opposes artificial contraception; many Protestants and Muslims accept it in some situations.",
   "Marriage is a sacred commitment; views on same-sex marriage differ (some churches now bless or perform it).", "Divorce: Catholics do not recognise divorce but allow annulment; many Protestants allow divorce and remarriage; Islam allows divorce as a last resort.",
   "The family's purpose: procreation, stability and passing on faith.", "Gender equality: belief that men and women are equal before God, though roles in religion differ."])],
 [("Cohabitation", "Living together in a sexual relationship without being married."), ("Annulment", "A declaration that a marriage was never valid."), ("Procreation", "Having children."), ("Nuclear family", "Two parents and their children living together."), ("Gender discrimination", "Treating people unfairly because of their gender.")],
 [(1, 2, "Give two purposes of marriage in religion.", ["A lifelong commitment / companionship.", "Having children (procreation) / a stable family / uniting before God."]),
  (2, 4, "Explain two contrasting religious beliefs about contraception.", ["The Catholic Church opposes artificial contraception.", "Developed: sex should be open to new life (natural law).", "Many Protestants accept contraception.", "Developed: responsible family planning shows love."]),
  (2, 5, "Explain two religious beliefs about divorce. Refer to a source of authority.", ["Catholics teach marriage cannot be dissolved.", "Developed: 'what God has joined together, let no one separate' (Mark 10:9).", "Many Protestants allow divorce if the marriage has failed.", "Developed: forgiveness and a second chance.", "Relevant source of authority, e.g. Mark 10:9 or Church teaching."]),
  LV("'Marriage is no longer important today.' Evaluate this statement.")])

theme("religion-and-life",
 "Religious and non-religious people have different views on the origins of the universe and life, the value of the world, the use and abuse of the environment and animals, abortion, euthanasia and the afterlife.",
 [("Origins and the world", ["The Big Bang theory and evolution explain origins scientifically; some believers see them as compatible with creation.", "Stewardship: humans have a duty to care for the world.", "Environmental issues: pollution, climate change, using natural resources."]),
  ("Life issues", ["Sanctity of life: life is sacred and given by God.", "Quality of life: what makes life worth living.", "Abortion and euthanasia: views range from total opposition (e.g. Catholic Church) to acceptance in some circumstances.", "UK law allows abortion up to 24 weeks with two doctors' agreement; euthanasia is illegal."])],
 [("Stewardship", "The duty to care for the world on God's behalf."), ("Sanctity of life", "The belief that life is holy because it is created by God."), ("Quality of life", "The general wellbeing of a person, in health, comfort and happiness."), ("Euthanasia", "Ending a person's life painlessly to relieve suffering."), ("Abortion", "The deliberate ending of a pregnancy.")],
 [(1, 1, "What is meant by 'stewardship'?", ["The duty to look after the world for God."]),
  (2, 4, "Explain two contrasting beliefs about euthanasia.", ["Many Christians oppose it because of the sanctity of life.", "Developed: only God should decide when life ends.", "Some people support it because of quality of life.", "Developed: it ends unbearable suffering / respects autonomy."]),
  LV("'Religious people should do more to protect the environment.' Evaluate this statement.")])

theme("the-existence-of-god-and-revelation",
 "Philosophical arguments for and against God's existence include the design, first cause and miracles arguments, and the problem of evil. Revelation, special and general, is a way people claim to know God.",
 [("Arguments", ["Design argument (Paley's watch): the world's complexity suggests a designer.", "First cause argument (Aquinas): everything has a cause, so there must be an uncaused first cause.", "Miracles suggest God acts in the world.", "Against: evolution explains design; the universe may not need a cause; evil and suffering challenge belief."]),
  ("Revelation", ["Special revelation: visions, scripture, direct experiences of God.", "General revelation: through nature, conscience or reason.", "Some argue revelations may be hallucinations or wishful thinking."])],
 [("Design argument", "The argument that the complexity of the world shows it was designed by God."), ("First cause argument", "The argument that everything has a cause, so God must be the first cause."), ("Miracle", "A seemingly impossible event, usually good, thought to be caused by God."), ("Special revelation", "God revealing himself directly, e.g. through a vision."), ("General revelation", "God revealed through the ordinary world, e.g. nature.")],
 [(1, 1, "Who used the watch analogy as part of the design argument?", ["William Paley."]),
  (2, 4, "Explain two arguments against the design argument.", ["Evolution by natural selection explains apparent design.", "Developed: no designer is needed.", "The world contains suffering and imperfection.", "Developed: a good designer would not create this."]),
  LV("'The first cause argument proves God exists.' Evaluate this statement.")])

theme("religion-peace-and-conflict",
 "Religions teach about peace, justice, forgiveness and reconciliation, and differ on whether violence and war can be justified. Issues include terrorism, nuclear weapons, just war theory and pacifism.",
 [("Key ideas", ["Reasons for war: greed, self-defence, retaliation.", "Just war theory: just cause, correct authority, last resort, proportional means, and a good chance of success.", "Holy war: fighting for religious reasons.", "Pacifism: refusing to take part in war (e.g. Quakers).", "Nuclear and chemical weapons are widely condemned because they kill indiscriminately.", "Religious groups work for peace and help victims of war."])],
 [("Just war theory", "A set of conditions that a war must meet to be morally justified."), ("Pacifism", "The belief that all violence and war are wrong."), ("Reconciliation", "Restoring friendly relations after conflict."), ("Terrorism", "The use of violence to frighten people in order to achieve political aims.")],
 [(1, 2, "Give two conditions of just war theory.", ["Just cause / last resort / proportional / legitimate authority / good intention / chance of success."]),
  (2, 4, "Explain two religious beliefs about pacifism.", ["Some Christians are pacifist because Jesus taught 'love your enemies'.", "Developed: Quakers refuse to fight.", "Others accept war only as a last resort.", "Developed: just war theory."]),
  LV("'War can never be justified.' Evaluate this statement.")])

theme("religion-crime-and-punishment",
 "Religions teach about good and evil, the causes of crime and the aims of punishment. Debates include forgiveness, corporal punishment and the death penalty.",
 [("Key ideas", ["Causes of crime: poverty, upbringing, mental illness, addiction, greed, hate.", "Aims of punishment: retribution, deterrence, reformation.", "Forgiveness is central in Christianity ('seventy times seven').", "The death penalty is banned in the UK; some religious people support it for murder, many oppose it because of the sanctity of life."])],
 [("Retribution", "Punishment that makes the offender pay for what they have done."), ("Deterrence", "Punishment intended to put people off committing crime."), ("Reformation", "Punishment intended to change the offender's behaviour for the better."), ("Forgiveness", "Showing grace and mercy and letting go of resentment.")],
 [(1, 2, "Give two aims of punishment.", ["Retribution / deterrence / reformation / protection."]),
  (2, 4, "Explain two religious beliefs about the death penalty.", ["Many Christians oppose it because of the sanctity of life.", "Developed: only God should take life / the offender may reform.", "Some support it, citing 'an eye for an eye'.", "Developed: justice for the victim / some Muslims accept it for certain crimes."]),
  LV("'Reformation is the most important aim of punishment.' Evaluate this statement.")])

theme("religion-human-rights-and-social-justice",
 "Religions teach about human rights, prejudice and discrimination, freedom of religious expression, wealth, poverty and exploitation.",
 [("Key ideas", ["Human rights and the responsibility to protect them.", "Prejudice and discrimination based on race, gender, sexuality or religion.", "Wealth: using it responsibly; tithing, zakah and charity.", "Poverty and exploitation: fair pay, people trafficking, excessive interest."])],
 [("Human rights", "The basic rights and freedoms that every person should have."), ("Prejudice", "Unfairly judging someone before the facts are known."), ("Discrimination", "Treating someone unfairly because of their group."), ("Social justice", "Ensuring fairness and equality in society."), ("Exploitation", "Treating people unfairly for your own benefit.")],
 [(1, 2, "Give two forms of exploitation of the poor.", ["Excessive interest on loans / unfair pay / people trafficking / modern slavery."]),
  (2, 4, "Explain two religious beliefs about wealth.", ["Wealth is a gift from God to be used to help others.", "Developed: the parable of the rich man and Lazarus.", "Loving money can lead to sin.", "Developed: 'the love of money is a root of all kinds of evil'."]),
  LV("'Religious people should give away all their wealth.' Evaluate this statement.")])
print("rs done")
