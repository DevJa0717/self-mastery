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
