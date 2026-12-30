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
