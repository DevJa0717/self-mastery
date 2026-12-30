"""Builds the readings for the paths on the absurd, obedience, reason, neglected thinkers, the brain, the mind and mathematics.
Usage: extract_after.py <folder of source files>. The folder holds Project Gutenberg texts as <number>.txt and the saved
Wikisource pages named below."""
import re, json, sys, pathlib
SRC = pathlib.Path(sys.argv[1]); OUT = pathlib.Path(__file__).parent.parent/"content/readings"
G = "https://www.gutenberg.org/ebooks/"
def raw(f): return (SRC/f).read_text(encoding="utf-8-sig", errors="replace")
def save(rid, title, author, credit, source, ps, verse=False):
    ps = [re.sub(r"\[Footnote.*?\]$|\[\d+\]|\{\d+\}|​", "", p, flags=re.S).replace("_", "").replace("--", "—").strip() for p in ps]; ps = [p for p in ps if p]; n = sum(len(p.split()) for p in ps)
    json.dump(dict(id=rid, title=title, author=author, credit=credit, source=source, verse=verse, words=n, paras=ps), open(OUT/f"{rid}.json", "w"), ensure_ascii=False, indent=0)
    print(rid, n, "|", ps[0][:50], "|", ps[-1][-60:])
def paras(t): return [" ".join(p.split()) for p in re.split(r"\n\s*\n", t) if p.strip()]
def between(t, a, b, inclusive=True):
    find = lambda s, at: re.compile(r"\s+".join(map(re.escape, s.split()))).search(t, at)
    i = find(a, 0); assert i, a; m = find(b, i.start()); assert m, b
    return t[i.start():m.end() if inclusive else m.start()]

# AFTER THE ABSURD
save("siduri", "What the alewife said to Gilgamesh", "Babylonian, about the 18th century BCE", "Translated by Morris Jastrow and Albert T. Clay, 1920. They call the hero Gish", G+"11000",
     ["\n".join(l.strip().strip('"') for l in between(raw("11000.txt"), '"Why, O Gish', 'rejoice in thy bosom!"').splitlines())], True)
t = raw("18269.txt")
save("pascal-diversion", "On diversion", "Blaise Pascal, written about 1658, published in 1670", "From the Pensées, translated by W. F. Trotter, fragment 139", G+"18269", paras(between(t, "When I have occasionally set myself", "thinking of themselves.\n\n\n140", True).replace("\n\n\n140", "")))
save("leopardi-nature", "Dialogue between Nature and an Icelander", "Giacomo Leopardi, 1824", "Translated by Charles Edwardes, 1882", G+"52356", [p for p in paras(re.sub(r"\[\d\]", "", between(raw("52356.txt"), "An Icelander who had travelled", "museums of Europe."))) if not p.startswith("[Footnote")])
t = raw("10732.txt")
save("schopenhauer-suffering", "On the sufferings of the world", "Arthur Schopenhauer, 1851", "Translated by T. Bailey Saunders. A selection, with the end of the essay", G+"10732",
     [p for p in paras(between(t, "Unless _suffering_ is the direct", "what their sentence means.") + "\n\n" + between(t, "He who lives to see two or three", "their effect is gone.") + "\n\n* * *\n\n" + between(t, "_Pardon's the word to all_", "owes to his fellow.")) if not p.startswith("[Footnote")])
t = [p.strip() for p in raw("ws-conf4.txt").splitlines() if len(p.strip()) > 200]
i = next(k for k, p in enumerate(t) if p.startswith("My mental condition")); j = next(k for k, p in enumerate(t) if p.startswith("'Art, poetry?'"))
save("tolstoy-well-read", "The traveler in the well", "Leo Tolstoy, 1882", "From A Confession, chapter IV, translated by Louise and Aylmer Maude", "https://en.wikisource.org/wiki/A_Confession_(Maude%27s_translation)/IV", t[i:j+1])
t = raw("600.txt")
save("underground", "Twice two makes five", "Fyodor Dostoevsky, 1864", "From Notes from the Underground, part one, chapters VIII and IX, translated by Constance Garnett", G+"600",
     paras(between(t, "Good heavens, gentlemen, what sort of free will", "As if free will meant that!") + "\n\n" + between(t, "Gentlemen, I am joking", "infinitely superior to twice two makes four.")))
t = raw("14636.txt")
save("unamuno", "The man of flesh and bone", "Miguel de Unamuno, 1913", "From The Tragic Sense of Life, translated by J. E. Crawford Flitch, 1921. A selection", G+"14636",
     paras(between(t[t.index("THE MAN OF FLESH AND BONE", t.index("THE MAN OF FLESH AND BONE")+30):], "_Homo sum; nihil humani", "resolves equations of the second degree.") + "\n\n* * *\n\n" + between(t, "Faced with this risk", "tortures me.")))

# REVOLT AND OBEDIENCE
t = [p.strip() for p in raw("ws-boetie.txt").splitlines() if len(p.strip()) > 150]
k = lambda s: next(i for i, p in enumerate(t) if s in p)
chain = "\n\n".join(t[k("it is not arms that defend the tyrant"):][:4])
save("boetie", "Why a million obey one", "Étienne de La Boétie, about 1550", "From the Discourse on Voluntary Servitude, translated by Harry Kurz, 1942. A selection", "https://en.wikisource.org/wiki/Discourse_on_Voluntary_Servitude",
     [t[k("For the present I should like merely")], between(t[k("But O good Lord!")], "Shall we call subjection", "our tongues refuse to name?"), t[k("Everyone knows that the fire")],
      between(t[k("Poor, wretched, and stupid")], "All this havoc", "break in pieces."), "* * *", *paras(between(chain, "I come now to a point", "by this cord to which they are tied."))])
t = raw("71.txt")
save("thoreau", "A counter friction to stop the machine", "Henry David Thoreau, 1849", "From On the Duty of Civil Disobedience. A selection", G+"71",
     paras(between(t, "There are thousands who are _in opinion_", "temporary guardian of it.") + "\n\n" + between(t, "It is not a man’s duty, as a matter of course", "which we have made.") + "\n\n" + between(t, "Unjust laws exist", "rebels?") + "\n\n" + between(t, "If the injustice is part of the necessary friction", "which I condemn.") + "\n\n" + between(t, "Under a government which imprisons any unjustly", "if any such is possible.")))
t = raw("g-swaraj.txt")
br = lambda s, *at: re.sub("(" + "|".join(r"\s+".join(map(re.escape, a.split())) for a in at) + ")", r"\n\n\1", s)
save("gandhi-force", "The force that history does not record", "M. K. Gandhi, 1909", "From Indian Home Rule, chapter XVII, in his own English translation of 1910. A selection", G+"40461",
     paras(br(between(t, "READER: Is there any historical evidence as to the success", "is not noted in history.") + "\n\n" + between(t, "EDITOR: Passive resistance is a method of securing", "key to the use of soul-force.") + "\n\n" + between(t, "READER: From what you say, I deduce that passive resistance is a", "a weapon merely of the weak."), "EDITOR: The poet", "The fact that there are so many", "Thousands, indeed", "Everybody admits that sacrifice", "EDITOR: This is gross", "What do you think? Wherein", "This, however, I will admit", "Passive resistance is an all-sided")))

# THE LIMITS OF REASON
save("kant-enlightenment", "What is enlightenment?", "Immanuel Kant, 1784", "Translated from the German for this course. A selection", "https://de.wikisource.org/wiki/Beantwortung_der_Frage:_Was_ist_Aufkl%C3%A4rung%3F", paras("""
Enlightenment is the way out by which human beings leave an immaturity for which they are themselves to blame. Immaturity is the inability to use your own understanding without the guidance of another. You are yourself to blame for it when its cause lies not in a lack of understanding, but in a lack of resolve and of courage to use it without the guidance of another. Sapere aude! Have the courage to use your own understanding! That is the motto of enlightenment.

Laziness and cowardice are the reasons why such a large part of humankind, long after nature has released them from the guidance of others, still gladly remain immature all their lives, and why it is so easy for others to set themselves up as their guardians. It is so comfortable to be immature. If I have a book that has understanding for me, a pastor who has a conscience for me, a doctor who judges my diet for me, and so on, then I do not need to make any effort myself. I do not need to think, if only I can pay. Others will take over the tiresome business for me.

The guardians who have so kindly taken it upon themselves to supervise them see to it that by far the greatest part of humankind (including the whole of the fair sex) should think the step to maturity not only hard but also very dangerous. First they have made their domestic animals dumb, and have carefully prevented these quiet creatures from daring to take a single step outside the walker in which they have shut them up. Then they show them the danger that threatens them if they try to walk alone. Now this danger is not really so very great, for after falling a few times they would surely learn to walk in the end. But one example of this kind makes people timid, and as a rule scares them off from all further attempts.

So it is hard for any single person to work his way out of an immaturity that has become almost second nature to him. He has even grown fond of it, and for the time being he is really unable to use his own understanding, because nobody has ever let him try. Rules and formulas, those mechanical tools for a reasonable use, or rather misuse, of his natural gifts, are the ankle irons of an everlasting immaturity. Even someone who threw them off would make only an uncertain jump over the narrowest ditch, because he is not used to moving freely like that. And so there are only a few who have managed, by working on their own minds, to free themselves from immaturity and yet to walk with a steady step.

But that a public should enlighten itself is more likely. Indeed, if only it is left its freedom, it is almost bound to happen. For there will always be a few who think for themselves, even among the guardians appointed for the great crowd. When they have thrown off the yoke of immaturity themselves, they will spread around them the spirit of a reasonable estimate of one's own worth, and of the calling of every human being to think for himself.

A revolution may perhaps bring about the fall of a personal despotism and of an oppression that is greedy for profit or for power, but never a true reform of the way people think. New prejudices will serve, just as well as the old ones did, as a leash for the great unthinking crowd.

For this enlightenment, however, nothing is needed but freedom, and indeed the most harmless of all the things that may be called freedom: the freedom to make public use of one's reason in all matters. But now I hear people calling from all sides: do not argue! The officer says: do not argue, drill! The tax official says: do not argue, pay! The clergyman says: do not argue, believe! (Only one lord in the world says: argue as much as you like, and about whatever you like, but obey!)

If it is now asked, do we live at present in an enlightened age, then the answer is: no, but we do live in an age of enlightenment.
"""))
t = raw("4705.txt")
save("hume-backgammon", "The despair of a philosopher, and how it ended", "David Hume, 1739", "From A Treatise of Human Nature, book I, the conclusion. A selection", G+"4705",
     paras(between(t, "Methinks I am like a man, who having struck", "in the same leaky weather-beaten vessel") + ".\n\n" + between(t, "The intense view of these manifold contradictions", "to enter into them any farther.") + "\n\n" + between(t, "Here then I find myself absolutely", "reasoning and philosophy.") + "\n\n" + between(t, "At the time, therefore, that I am tired", "this is the origin of my philosophy.") + "\n\n" + between(t, "The conduct of a man, who studies philosophy in this careless", "account of either of them.")))
t = [p.strip() for p in raw("ws-clifford.txt").splitlines() if len(p.strip()) > 150]
k = lambda s: next(i for i, p in enumerate(t) if s in p)
save("clifford-ship", "The shipowner's sincere belief", "W. K. Clifford, 1877", "From The Ethics of Belief. A selection", "https://en.wikisource.org/wiki/The_Ethics_of_Belief",
     [t[k("A shipowner was about")], t[k("What shall we say of him")], t[k("Let us alter the case")], t[k("And no one man's belief")], t[k("It is not only the leader of men")], t[k("And, as in other such cases")]])
t = raw("26659.txt")
save("james-will", "When faith helps to make the fact", "William James, 1896", "From The Will to Believe. A selection", G+"26659",
     paras(between(t, "Next, let us call the decision", "forced, living, and momentous kind.") + "\n\n" + between(t, "Next, if I say to you: \"Choose between", "of this forced kind.") + "\n\n" + between(t, "The thesis I defend is, briefly stated, this", "losing the truth_") + ".\n\n* * *\n\n" + between(t, "Turn now from these wide questions of good", "regulate our lives!") + "\n\n* * *\n\n" + between(t, "We stand on a mountain pass", "we cannot meet death better.")))

# THINKERS THE CANON LEFT OUT
save("wang-ghosts", "On ghosts, and why they should be naked", "Wang Chong, about 80 CE", "From Balanced Inquiries (Lun-heng), chapter On Death, translated by Alfred Forke, 1907. A selection", "https://archive.org/details/lunheng01wang", paras("""
People say that the dead become ghosts, are conscious, and can hurt men. Let us examine this by comparing men with other beings.

The dead do not become ghosts, have no consciousness, and cannot injure others. How do we know this? We know it from other beings. Man is a being, and other creatures are likewise beings. When a creature dies, it does not become a ghost, for what reason then must man alone become a ghost, when he expires? In this world you can separate man from other creatures, but not on the ground that he becomes a ghost.

Man lives by the vital fluid. When he dies, this vital fluid is exhausted. It resides in the arteries. At death the pulse stops, and the vital fluid ceases to work; then the body decays, and turns into earth and clay. By what could it become a ghost?

The fluid becomes man, just as water turns into ice. The water crystallises to ice, and the fluid coagulates, and forms man. The ice melting becomes water, and man dying becomes spirit again.

From the time when heaven and earth were set in order, and the reign of the "Human Emperors" downward people died at their allotted time. Of those, who expired in their middle age, or quite young, millions and millions might be counted. The number of the persons actually living would be less than that of those who died. If we suppose that after death a man becomes a ghost, there would be a ghost on every road, and at every step. Should men appear as ghosts after death, then tens of thousands of ghosts ought to be seen. They would fill the halls, throng the courts, and block the streets and alleys, instead of the one or two which are occasionally met with.

Sick people see ghosts, and say that So-and-So has come to them. At that time So-and-So was not yet dead, but the fluid perceived resembled him. If the dead become ghosts, how is it that sick people see the bodies of the living?

The nature of heaven and earth is such, that a new fire can be lighted, but an extinguished fire cannot be set ablaze again. A new man can be born, but a dead one cannot be resurrected. If burnt-out ashes could be kindled again into a blazing fire, I would be very much of opinion that the dead might take a bodily form again. Since, however, an extinguished fire cannot burn again, we are led to the conclusion that the dead cannot become ghosts.

Ghosts are considered to be the vital spirits of the dead. If this were really the case, people seeing ghosts ought to see their bodies naked only, but not wearing dresses, or covered with garments, because garments have no vital spirits. When men die, their clothes become decomposed together with their bodies, how could they be put on again?

Since the dead cannot become ghosts, they cannot have any consciousness either. We infer this from the fact that before their birth men have no consciousness.
"""))
save("sorjuana-kitchen", "What I learned while they forbade me books", "Sor Juana Inés de la Cruz, 1691", "From the Reply to Sister Filotea, translated from the Spanish for this course. A selection", "https://www.ensayistas.org/antologia/XVII/sorjuana/sorjuana1.htm", paras("""
I was not yet three years old when my mother sent a sister of mine, older than I, to learn to read at one of those schools for little girls. Affection and mischief took me along after her. When I saw that she was being given lessons, such a desire to know how to read caught fire in me that I deceived the teacher, or so I thought, and told her that my mother wished her to give me lessons too. She did not believe it, because it was not believable. But to humor the joke she gave me one. I went on going and she went on teaching me, now no longer as a joke, because experience had shown her otherwise. And I learned to read in so short a time that I already knew how when my mother found out.

I remember that in those days, though I had the sweet tooth that is usual at that age, I kept from eating cheese, because I had heard it said that it made people slow-witted. The wish to know was stronger in me than the wish to eat, powerful as this is in children. Later, when I was six or seven and already knew how to read and write, along with all the other skills of needle and sewing that women learn, I heard that there was a University in Mexico City, with schools where the sciences were studied. No sooner had I heard it than I began to pester my mother to death, begging her again and again to change my dress and send me to Mexico City, to the house of some relatives she had there, to study at the University. She would not do it, and she was quite right. But I satisfied my wish by reading many different books that my grandfather had, and neither punishments nor scoldings were enough to stop me.

I began to learn Latin grammar, in which I believe I did not take even twenty lessons. And so intense was my effort that, although women, and most of all in the flower of their youth, so greatly value the natural ornament of their hair, I used to cut off four or six finger widths of mine. I measured how far it had reached before, and made it a law for myself that if, by the time it had grown back to there, I did not know such and such a thing that I had set myself to learn while it grew, I would have to cut it again as a punishment for being so slow. And so it happened that it grew and I did not know what I had set myself, for the hair grew fast and I learned slowly. And I did cut it as a punishment for my slowness, for it did not seem right to me that a head should be dressed in hair that was so naked of knowledge, which was the more desirable ornament.

* * *

Once they managed it, through a very holy and very simple prioress, who believed that study was a matter for the Inquisition, and ordered me not to study. I obeyed her, for the three months or so that her power to command lasted, as far as not picking up a book. But as for not studying at all, since that does not lie within my power, I could not do it. For although I did not study in books, I studied in all the things that God created. They served me as letters, and this whole machine of the universe as a book.

I saw nothing without reflecting on it, I heard nothing without considering it, even in the smallest and most material things.

I used sometimes to walk up and down at the front of one of our dormitories, which is a very large room, and I noticed that although the lines of its two sides are parallel and its ceiling is level, the eye pretends that its lines lean toward each other, and that its ceiling is lower in the distance than nearby. From this I inferred that lines of sight run straight, but not parallel, and that they come together in the figure of a pyramid. And I wondered whether this might be the reason that made the ancients doubt whether the world was a sphere or not. For although it seems so, it could be a deception of the eye.

Two little girls were playing with a top in front of me, and hardly had I seen the movement and the shape when I began, with this madness of mine, to consider how easily a round form moves, and how the impulse lasted once it had been given, independent of its cause, since the top went on dancing when the girl's hand, which was the moving cause, was far away. Not content with this, I had flour brought and sifted, so that when the top danced on it, one could tell whether the circles that it drew with its movement were perfect or not. And I found that they were only spiral lines, which lost their roundness little by little as the impulse grew weaker.

And what could I not tell you, my lady, of the secrets of nature that I have discovered while cooking? I see that an egg holds together and fries in butter or oil, and on the contrary falls to pieces in syrup; that for sugar to stay liquid it is enough to add the smallest amount of water in which there has been a quince or some other sour fruit; that the yolk and the white of one and the same egg are so opposed that for sugar each of the two serves by itself, and both together do not. I do not want to tire you with such trifles, which I tell only to give you a full account of my nature, and I believe that they will make you laugh. But, my lady, what can we women know except kitchen philosophies? Lupercio Leonardo said it well: one can very well philosophize and prepare supper. And I often say, when I see these little things: if Aristotle had cooked, he would have written a great deal more.
"""))
t = raw("3420.txt")
save("wollstonecraft-cage", "The gilded cage", "Mary Wollstonecraft, 1792", "From A Vindication of the Rights of Woman, chapters II to IV. A selection", G+"3420",
     paras(between(t, "As a philosopher, I read with indignation", "amiable weaknesses, etc.?") + "\n\n" + between(t, "Women are every where in this deplorable", "with surprise.") + "\n\n" + between(t, "Ah! why do women, I write", "given in exchange.") + "\n\n" + between(t, "I am fully persuaded, that we should hear of none of these", "but over themselves.")))
t = raw("g-cooper.txt")
save("cooper-enter", "When and where I enter", "Anna Julia Cooper, 1892", "From A Voice from the South. A selection", G+"61741",
     [" ".join(p.split()) for p in [between(t, "One muffled strain in the Silent South", "expectant Black Woman") + ".", between(t, "Not by pointing to sun-bathed mountain tops", "Negro race enters with me_.”"), between(t, "The colored woman of to-day occupies", "unacknowledged factor in both."), between(t, "The cause of freedom is not the cause of a race", "birthright of humanity."), between(t, "woman’s lesson is taught and woman’s cause is won", "under a mighty wrong.").replace("woman’s lesson", "Then woman’s lesson", 1), between(t, "Her wrongs are thus indissolubly", "government of the nation.")]])
t = raw("57317.txt")
def verse(s):
    out = []
    for l in s.splitlines():
        l = re.sub(r"\[\d+\]|\s{3,}\d+\s*$", "", l.rstrip())
        if re.match(r"^ {5,}\S", l) and out: out[-1] += " " + l.strip()
        elif l.strip(): out.append(l.strip())
    return "\n".join(out)
save("iqbal-selfhood", "The secret of the self", "Muhammad Iqbal, 1915", "From The Secrets of the Self, translated from the Persian by R. A. Nicholson, 1920. A selection", G+"57317",
     [verse(between(t, "The form of existence is an effect of the Self", "to be other than itself.")), verse(between(t, "Subject, object, means, and causes", "Burns, shines, walks, and flies.")), verse(between(t, "‘Tis the nature of the Self to manifest itself", "on the sea’s back.")),
      verse(between(t, "By asking, poverty is made more abject", "from thine own side!")), verse(between(t, "Happy the man who thirsting in the sun", "in the midst of the sea!"))], True)

# Path 27, the brain
t = raw("ws-harlow.txt")
one = lambda s: " ".join(s.split()).replace("m-", "m-")
save("harlow-gage", "The passage of an iron bar through the head", "John M. Harlow, 1868", "From Recovery from the Passage of an Iron Bar through the Head, read before the Massachusetts Medical Society. A selection", "https://en.wikisource.org/wiki/Recovery_from_the_passage_of_an_iron_bar_through_the_head",
     [one(p) for p in [between(t, "The case occurred nearly twenty years ago", "variously explained away."), between(t, "The subject of it was Phin. P. Gage", "to the date of this injury."), between(t, "He was engaged in charging a hole", "smeared with blood and\nbrain."), between(t, "The patient was thrown upon his back", "\"the iron entered there and passed through my head.\""), between(t, "At 10, P.M., same evening", "at work in a few days.\""), "* * *",
      between(t, "The friends and attendants are in hourly expectancy", "native place in New Hampshire.") + " " + between(t, "One of the attendants implored me", "killing the man"), "* * *", between(t, "Oct. 20th", "very childish."), between(t, "Yesterday he walked half a mile", "money to meet it."), "* * *",
      between(t, "Applied for his situation as foreman", "\"no longer Gage.\""), between(t, "His mother, a most excellent lady", "a year and a half."), between(t, "In August, 1852, nearly four years", "drawn \nby six horses."), between(t, "\"Had been ploughing the day before", "in every place he tried.\""), "* * *",
      between(t, "This case is chiefly interesting to me", "recuperative powers of nature."), between(t, "Mentally the recovery certainly was only partial", "degree or quantity."), between(t, "I can only say, in conclusion", "God healed him.")]])
t = raw("g-psych.txt").replace("=Ethical and Pedagogical Importance of the Principle of Habit.=--", "")
t = t[t.index("The phenomena of habit" if "The phenomena of habit" in t else "HABIT."):]
b = lambda a, z: one(between(t, a, z))
save("james-habit", "Habit", "William James, 1892", "From Psychology: Briefer Course, chapter X. A selection", G+"55262",
     [b('"Habit a second nature!', "man's nervous structure.\""), b("Riderless cavalry-horses", "secured."), b("Habit is thus the enormous fly-wheel", "never soften again."), b("The great thing, then, in all education", "set the matter right."), "* * *",
      b("The first is that in the acquisition of a new habit", "occurring at all."), b("The second maxim is", "infallibly right."), b("A third maxim may be added", "'set' to the brain."), b("No matter how full a reservoir", "to their use."), b("When a resolve or a fine glow", "manly concrete deed."), b("The weeping of the Russian lady", "less glaring scale."), b("The remedy would be, never to suffer", "take place."), "* * *",
      b("These latter cases make us aware", "same psychic fact."), b("As a final practical maxim", "in the blast."), b("The hell to be endured hereafter", "wiped out."), b("Of course this has its good side", "all other causes put together.")])

# Path 28, society of mind
save("james-stream", "The stream of consciousness", "William James, 1892", "From Psychology: Briefer Course, chapter XI. A selection", G+"55262",
     [b("In this room", "different personal minds."), "* * *", b("Now we are seeing, now hearing", "identically"  if False else "another part bright yellow, to give its real sensational effect."), b("We feel things differently accordingly", "the sky is sad."), b("Often we are ourselves struck at the strange", "we know not how."), "* * *",
      b("When Paul and Peter wake up", "to that of Paul."), b("Consciousness, then, does not appear", "or of subjective life."), b("Does not a loud explosion", "contrasting-with-it."), b("When we take a general view of the wonderful stream", "closed by a period."), b("Let anyone try to cut a thought", "no longer a crystal but a drop,").rstrip(",") + ".", "* * *",
      b("Suppose we try to recall a forgotten name", "it is an intense feeling."), "* * *", b("A thing may be present to a man a hundred", "his experience thereby."), b("The problem with the man is less", "choose to become."), b("One great splitting of the whole", "in a different place.")])
t = raw("1906.txt"); t = t[t.index("The writer commences"):]
save("butler-machines", "The Book of the Machines", "Samuel Butler, 1872", "From Erewhon, chapters XXIII and XXIV. A selection", G+"1906",
     [b("“There was a time, when the earth", "no signs of them at present?"), "* * *", b("“There is no security”", "forbid them further progress?"), b("“But who can say that the vapour engine", "‘device.’”"), "* * *", b("“There is a kind of plant that eats", "where is the use of consciousness?"), b("“Even a potato", "native soil" if False else "I will overcome.’").replace("[5]", ""), b("“The potato says these things", "mankind is not everybody."), "* * *",
      b("“But returning to the argument", "in themselves harmless?"), b("There was a time when it must have seemed highly", "as intricate as our own?"), b("Some people may say that man’s moral influence", "moral sense of any machine."), "* * *",
      b("“It is said by some that our blood", "nourishing the heart of the town?"), b("“This is all very well.", "his for theirs."), b("“True, from a low materialistic", "that they may rule."), b("How many men at this hour", "mechanical kingdom?"), b("Are there not probably more men engaged", "better than any intellect?")])
t = raw("milinda-chariot.txt")
save("milinda-chariot", "The king and the chariot", "The Questions of King Milinda, about the first century BCE to the second CE", "Translated from the Pali by T. W. Rhys Davids, 1890. Slightly shortened, with his notes left out", "https://archive.org/details/questionsofkingm0035unse", paras(t))

# Path 29, mathematics from Sumer onward
t = raw("1643.txt")
def talk(s): return paras(s)
save("meno-square", "The slave boy and the double square", "Plato, about 385 BCE", "From Meno, translated by Benjamin Jowett. A selection. The square that Socrates draws has sides of two feet", G+"1643",
     talk(between(t, "SOCRATES: Tell me, boy, do you know that a figure like this", "MENO: Certainly not.") + "\n\n" + between(t, "SOCRATES: But does not this line become doubled", "BOY: Yes; I think so.") + "\n\n" + between(t, "SOCRATES: Try and see if you can tell me how much", "SOCRATES: Then he was the better for the torpedo's touch?") + "\n\nMENO: I think so.\n\n" + between(t, "SOCRATES: Mark now the farther development", "BOY: Certainly, Socrates.") + "\n\n" + between(t, "SOCRATES: What do you say of him, Meno?", "asked questions?") + "\n\nMENO: Yes.\n\n* * *\n\n" + between(t, "SOCRATES: And I, Meno, like what I am saying.", "utmost of my power.")))
t = raw("674.txt")
save("archimedes-death", "Archimedes at the siege of Syracuse", "Plutarch, about 100 CE", "From the Life of Marcellus, the Dryden translation, revised by A. H. Clough. A selection", G+"674",
     [b("Archimedes, however, in writing to king Hiero", "offensive and defensive, of a siege."), "* * *", b("But when Archimedes began to ply his engines", "against the land forces all") + " " + b("sorts of missile weapons", "overwhelmed them from no visible means, began to think they were fighting with the gods.") if False else b("Archimedes had provided and fixed most of his", "fighting with the gods."), b("Yet Marcellus escaped unhurt", "a long siege."), "* * *", b("Yet Archimedes possessed so high a spirit", "admiration."), b("It is not possible to find in all geometry", "conclusion required."), b("And thus it ceases to be incredible", "delight in science."), b("His discoveries were numerous", "bears to the contained."), "* * *", b("But nothing afflicted Marcellus so much", "signal favors.")])
save("khwarizmi-algebra", "Completion and reduction", "Muhammad ibn Musa al-Khwarizmi, about 820", "From The Algebra of Mohammed ben Musa, translated from the Arabic by Frederic Rosen, 1831. A selection", "https://archive.org/details/algebraofmohamme00khuwuoft", paras(raw("khwarizmi-algebra.txt")))
t = raw("39713.txt"); t = t[t.rindex("MATHEMATICAL CREATION"):]
save("poincare-creation", "How the idea arrives", "Henri Poincaré, 1908", "From Mathematical Creation in Science and Method, translated by George Bruce Halsted, 1913. A selection", G+"39713",
     [b("As for myself, I must confess", "I had foreseen."), b("In fact, what is mathematical creation?", "discernment, choice."), "* * *", b("For fifteen days I strove", "a few hours."), b("Just at this time I left Caen", "at my leisure."), b("Then I turned my attention", "of non-Euclidean geometry."), b("Thereupon I left for Mont-Valérien", "without difficulty."), "* * *",
      b("Most striking at first", "less evident."), b("There is another remark to be made", "produced nothing."), b("The need for the second period", "the demonstration."), "* * *", b("It may be surprising to see emotional", "emotional sensibility."), b("The useful combinations are precisely", "to smile at it."), "* * *", b("Figure the future elements", "combination between them."), b("On the other hand, during a period", "new combinations."), b("What is the rôle of the preliminary", "continue their dance.")])
