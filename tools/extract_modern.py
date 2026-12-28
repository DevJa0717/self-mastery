"""Builds the readings for the paths on the Middle Discourses, law, class, conflict, manipulation and resilience.
Usage: extract_modern.py <folder of source files>. The folder holds Project Gutenberg texts as <number>.txt and the saved
Wikisource, Avalon and National Security Archive pages named below. The ten Middle Discourses were translated for this
course from the Pali (Mahasangiti edition), in selection. Bhikkhu Sujato's translation asks not to be used in AI-made
work, so nothing here is copied from it."""
import re, json, sys, html, pathlib
SRC = pathlib.Path(sys.argv[1]); OUT = pathlib.Path(__file__).parent.parent/"content/readings"
G = "https://www.gutenberg.org/ebooks/"
def raw(f): return (SRC/f).read_text(encoding="utf-8-sig", errors="replace")
def save(rid, title, author, credit, source, ps, verse=False):
    ps = [re.sub(r"\[\d+\]|​", "", p).replace("_", "").replace("--", "—").strip() for p in ps]; ps = [p for p in ps if p]; n = sum(len(p.split()) for p in ps)
    json.dump(dict(id=rid, title=title, author=author, credit=credit, source=source, verse=verse, words=n, paras=ps), open(OUT/f"{rid}.json", "w"), ensure_ascii=False, indent=0)
    print(rid, n, "|", ps[0][:50], "|", ps[-1][-60:])
def paras(t): return [" ".join(p.split()) for p in re.split(r"\n\s*\n", t) if p.strip()]
def between(t, a, b, inclusive=True):
    find = lambda s, at: re.compile(r"\s+".join(map(re.escape, s.split()))).search(t, at); i = find(a, 0).start(); m = find(b, i)
    return t[i:m.end() if inclusive else m.start()]
def strip(t): return re.sub(r"[ \t]+", " ", html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"(?i)</p>|<p( [^>]*)?>|<br ?/?>|<li>", "\n\n", re.sub(r"(?s)<(script|style).*?</\1>|<sup.*?</sup>", "", t)))))

MN = "Translated from the Pali for this course. A selection"
def mn(rid, n, title, text, verse=False): save(rid, title, f"The Buddha, Middle Discourse {n}, written down about the 1st century BCE", MN, f"https://suttacentral.net/mn{n}", [p.strip() for p in text.strip().split("\n\n")], verse)

mn("mn-mindfulness", 10, "Four things to watch", """
This path goes one way, monks. It leads to making beings clean, to getting beyond grief and lament, to the ending of pain and dejection, to finding the right way, to seeing Nibbana for oneself. It is the four ways of setting up mindfulness.

What four? Here a monk lives watching the body as body, keen, clearly aware and mindful, having put away longing and dejection about the world. He lives watching feelings as feelings. He lives watching the mind as mind. He lives watching things as things, keen, clearly aware and mindful, having put away longing and dejection about the world.

THE BREATH

And how does he watch the body as body? He goes to the forest, or to the foot of a tree, or to an empty hut, and sits down. He folds his legs, keeps his body upright, and sets up mindfulness before him. Mindful he breathes in, mindful he breathes out. Breathing in long, he knows: I am breathing in long. Breathing out short, he knows: I am breathing out short.

It is like a skilled turner or his apprentice. Making a long turn, he knows: I am making a long turn. Making a short turn, he knows: I am making a short turn.

WALKING

Again, when he is walking, a monk knows: I am walking. When he is standing he knows: I am standing. When he is sitting he knows: I am sitting. When he is lying down he knows: I am lying down. However his body is placed, he knows it to be so.

FEELINGS

And how does he watch feelings as feelings? When he feels something pleasant, he knows: I feel something pleasant. When he feels something painful, he knows: I feel something painful. When he feels something neither painful nor pleasant, he knows that.

THE MIND

And how does he watch the mind as mind? He knows a mind with desire in it as a mind with desire in it, and a mind without desire as a mind without desire. He knows a mind with hatred in it as a mind with hatred in it, and a mind without hatred as a mind without hatred. He knows a confused mind as confused, a shrunken mind as shrunken, a scattered mind as scattered.

So he lives watching the mind as mind, in himself, or in others, or in both. He lives watching how things arise in it, or how they pass away. Or the thought "there is mind" is simply present to him, just as far as is needed for knowing and for being mindful. He lives leaning on nothing, and he does not grasp at anything in the world.
""")

mn("mn-thoughts", 20, "Five ways to deal with a thought", """
Suppose that a monk attends to some sign, and because of it bad and unwholesome thoughts come up, tied to desire, to hatred or to confusion. Then he should attend to a different sign, one that is tied to what is wholesome. When he does, those thoughts are given up and disappear. A skilled carpenter or his apprentice drives out a coarse peg with a fine one. It is like that.

Suppose that he attends to a different sign and the thoughts still come. Then he should look into the danger in them: these thoughts are unwholesome, they are blameworthy, they end in pain. A young woman or man who likes to look well would be horrified and disgusted to have the carcass of a snake or a dog hung around the neck. It is like that.

Suppose that he looks into their danger and the thoughts still come. Then he should not remember them and not attend to them. A person with good eyes who does not want to see something that has come into view would shut them, or look the other way. It is like that.

Suppose that he pays them no mind and the thoughts still come. Then he should attend to stilling what is forming those thoughts. A man is walking fast. He thinks: why am I walking fast? What if I walk slowly? He walks slowly. He thinks: why am I walking slowly? What if I stand? He stands. He thinks: why am I standing? What if I sit? He sits. He thinks: why am I sitting? What if I lie down? He lies down. So he lets go of each coarser posture and takes up a finer one. It is like that.

Suppose that he attends to stilling what forms them and the thoughts still come. Then, with his teeth set and his tongue pressed to the roof of his mouth, he should hold down mind with mind, press it and wear it out. A strong man takes a weaker one by the head or the shoulders and holds him down. It is like that.

When he has done these things, and the thoughts are given up and disappear, his mind stands firm within itself, settles, becomes one and is composed. Such a monk is called a master of the ways that thoughts take. The thought that he wants to think, he will think. The thought that he does not want to think, he will not think.
""")

mn("mn-saw", 21, "The mistress and the maid, and the saw", """
Once, monks, here in Savatthi, there was a lady of the house named Vedehika. She had an excellent reputation. People said: Lady Vedehika is gentle. Lady Vedehika is humble. Lady Vedehika is calm. And Lady Vedehika had a servant named Kali, who was capable, hard-working and orderly in her duties.

It occurred to the servant Kali: My lady has an excellent reputation. They call her gentle, humble and calm. Is there anger in her which she does not show? Or is there none? Or is it only because my work is well done that she does not show the anger which is in her? What if I were to test my lady?

So Kali got up late. And Lady Vedehika said to her: "Hey, Kali!" "What is it, my lady?" "Why did you get up late?" "It is nothing, my lady." "Nothing, you wicked girl, and you get up late!" And she was angry and displeased, and she frowned.

Kali thought: There is anger in my lady which she does not show. It is not that there is none. It is because my work is well done. What if I were to test her further? So she got up later still. And Lady Vedehika was angry and displeased, and spoke words of displeasure.

Kali thought: What if I were to test her further? So she got up later still. And Lady Vedehika was angry and displeased. She seized the pin of the door bolt, struck her on the head and split it.

Then Kali, with her head split and the blood running, cried out to the neighbors: "Look, ladies, at the work of the gentle one! Look at the work of the humble one! Look at the work of the calm one!" And after a time Lady Vedehika had a bad reputation: Lady Vedehika is fierce. She is not humble. She is not calm.

In the same way, monks, a monk may be very gentle, very humble and very calm, as long as no unpleasant words reach him. It is when unpleasant words reach him that one can know whether he is gentle, humble and calm.

THE SAW

Even if low robbers were to cut you up, monks, limb by limb, with a two-handled saw, anyone who let his mind turn to hate because of it would not be carrying out my teaching.

Then too you should train yourselves like this: Our minds will not be changed. We will not utter evil words. We will live with care for their good, with a mind of kindness and no hatred inside. We will live with a mind of kindness that reaches out to that person, and beginning with that person, to the whole world.

If you kept this advice, the simile of the saw, often in mind, do you see any way of speaking, small or great, that you could not endure?
""")

mn("mn-raft", 22, "The snake and the raft", """
Suppose, monks, that a man who wants a snake goes about looking for a snake. He sees a big one and takes hold of it by the coils or by the tail. The snake would turn around and bite him in the hand, or the arm, or in some other limb, and from this he would come to death, or to pain like death. Why? Because he took hold of the snake in the wrong way.

In the same way some foolish people learn the teaching. When they have learned it, they do not examine with understanding what it is for. They learn it for the sake of finding fault with others, and for the sake of winning in debate. And they never come to the good for the sake of which one learns the teaching. Wrongly taken hold of, the teaching brings them harm and pain for a long time.

Suppose that a man who wants a snake sees a big one, and pins it down well with a forked stick, and then takes it firmly by the neck. Even if the snake wrapped its coils around his hand or his arm, he would not come to death from it, nor to pain like death. Why? Because he took hold of the snake in the right way.

THE RAFT

I will show you, monks, how the teaching is like a raft. It is for crossing over, and not for holding on to.

Suppose that a man on a long journey sees a great stretch of water. The near shore is full of danger and fear. The far shore is safe. There is no ferry and no bridge. He thinks: What if I gathered grass, wood, branches and leaves, tied a raft together, and got myself safely across on it, working with my hands and feet?

And he does so. When he has crossed over and stands on the other side, he thinks: This raft has been of great help to me. What if I lifted it on to my head, or put it on my shoulders, and went wherever I want to go? What do you think, monks? Would the man be doing with the raft what should be done with it?

"No, sir."

What should he do? When he has crossed over, he might think: This raft has been of great help to me. What if I pulled it up on dry land, or set it adrift on the water, and went wherever I want to go? If he did that, he would be doing with the raft what should be done with it.

In the same way I have shown you that the teaching is like a raft, for crossing over, and not for holding on to. When you understand that the teaching is like a raft, you will let go even of good teachings, and how much more of bad ones.
""")

mn("mn-abhaya", 58, "When to say something unwelcome", """
Prince Abhaya had been sent by a rival teacher with a question that was meant to have two horns. "Sir," he asked, "would the Buddha say something that is unwelcome and unpleasant to others?" If the answer was yes, he would say: then how are you different from ordinary people? If it was no, he would say: then why did you say what you said about Devadatta, who was angry and upset by it?

"Prince," said the Buddha, "that cannot be answered with a plain yes."

"Then, sir, the others have lost."

At that moment a baby boy, small and tender, was lying in the prince's lap. The Buddha said: "What do you think, prince? If this boy, through your carelessness or his nurse's, were to put a stick or a stone in his mouth, what would you do?"

"I would take it out, sir. And if I could not get it at once, I would hold his head with my left hand, crook a finger of my right hand and take it out, even if it drew blood. Why? Because I feel compassion for the boy."

"In the same way, prince. If I know that something is untrue, incorrect and of no benefit, and it is unwelcome to others, I do not say it.

If I know that something is true and correct but of no benefit, and it is unwelcome to others, I do not say it.

If I know that something is true, correct and of benefit, and it is unwelcome to others, then I know the time for saying it.

If I know that something is untrue, incorrect and of no benefit, and it is welcome to others, I do not say it.

If I know that something is true and correct but of no benefit, and it is welcome to others, I do not say it.

If I know that something is true, correct and of benefit, and it is welcome to others, then I know the time for saying it.

And why? Because I feel compassion for living beings."
""")

mn("mn-rahula", 61, "Advice to a son", """
Rahula saw his father coming from far off. He made a seat ready and put out water for washing the feet. The Buddha sat down and washed his feet. Then he left a little water in the bowl and said: "Rahula, do you see this little bit of water left in the bowl?"

"Yes, sir."

"That is how little there is of the seeker in people who are not ashamed to tell a lie on purpose."

He threw the bit of water away. "Do you see that this bit of water has been thrown away?" "Yes, sir." "In the same way people who are not ashamed to tell a lie on purpose have thrown away what there was of the seeker in them."

He turned the bowl upside down. He turned it up again. "Do you see that this bowl is hollow and empty?" "Yes, sir." "That is how hollow and empty the seeker's life is in people who are not ashamed to tell a lie on purpose.

If someone is not ashamed to tell a lie on purpose, I say that there is no evil which he would not do. So you should train yourself, Rahula: I will not tell a lie, even as a joke.

THE MIRROR

What do you think, Rahula? What is a mirror for?"

"For looking at oneself, sir."

"In the same way one should look, and look again, before one acts with the body, with speech or with the mind.

When you want to do something with the body, you should look at it: Would this act that I want to do lead to harm for me, or for others, or for both? If on looking you know that it would, you should by all means not do it. If on looking you know that it would not, and that it is wholesome and ends in happiness, you may do it.

While you are doing it, you should look at it: Is this act that I am doing leading to harm for me, or for others, or for both? If it is, stop. If it is not, go on with it.

When you have done it, you should look at it: Did this act that I have done lead to harm for me, or for others, or for both? If on looking you know that it did, you should confess it, lay it open and make it plain to the teacher or to wise companions, and practice restraint in future. If on looking you know that it did not, you may live glad and joyful, training day and night in wholesome things."
""")

mn("mn-fire", 72, "Where does the fire go?", """
The wanderer Vacchagotta had asked the Buddha one great question after another. Is the world eternal? Is it finite? Is the soul the same as the body? Does one who is awakened exist after death, or not, or both, or neither? To each he had been told: I do not hold that view. In the end he said that he was bewildered, and that he had lost even the confidence which he had gained from their earlier talk.

"No wonder that you are bewildered, Vaccha," said the Buddha. "This is deep and hard to see. I will ask you something in return. Answer as you see fit. If a fire were burning in front of you, would you know: this fire is burning in front of me?"

"I would, good Gotama."

"And if you were asked what this fire depends on for its burning, what would you say?"

"I would say that it burns in dependence on its fuel of grass and wood."

"If that fire in front of you went out, would you know: this fire in front of me has gone out?"

"I would."

"And if you were asked: this fire in front of you which has gone out, in which direction has it gone, to the east, the south, the west or the north? What would you say?"

"That does not apply, good Gotama. The fire burned in dependence on its fuel of grass and wood. When that is used up and no more is brought, then, being without food, it is simply said to have gone out."

"In the same way, Vaccha, the form by which one would describe an awakened one has been given up by him, cut off at the root, made like the stump of a palm tree. Freed from being reckoned in terms of form, he is deep, immeasurable, hard to fathom, like the great ocean. To say that he is reborn does not apply. To say that he is not reborn does not apply."
""")

mn("mn-truth", 95, "How to guard the truth", """
A brilliant young brahmin named Kapathika asked about the ancient hymns, handed down from teacher to teacher, of which the brahmins say: only this is true, and everything else is empty. What did the Buddha say to that?

"Is there even one among them, Bharadvaja, who says: I know this, I see this, only this is true?" "No, good Gotama." "Is there one teacher, or teacher's teacher, back through seven generations, who says so?" "No, good Gotama."

"Then it is like a file of blind men, each holding on to the next. The first does not see, the one in the middle does not see, and the last does not see."

"The brahmins do not honor it only out of faith, good Gotama, but also because it has been handed down."

"First you relied on faith, and now you speak of what has been handed down. There are five things, Bharadvaja, that can turn out in two ways, here and now. What five? Faith, liking, what has been handed down, thinking over reasons, and being satisfied with a view after pondering it. Something may be well believed, and yet be hollow, empty and false. Something may not be well believed, and yet be real, true and not otherwise. Something may be well liked, well handed down, well thought out, well pondered, and yet be hollow, empty and false. For a sensible person who guards the truth it is not fitting to come to the flat conclusion: only this is true, and everything else is empty."

"But in what way, good Gotama, does one guard the truth?"

"If a person has faith, and says: such is my faith, he guards the truth. But he does not yet come to the flat conclusion: only this is true, and everything else is empty. If a person likes something, or has received it from tradition, or has thought over the reasons, or is satisfied with a view after pondering it, and says: such is the view that satisfies me, he guards the truth. But he does not yet come to the flat conclusion: only this is true, and everything else is empty. In this way one guards the truth. But one has not yet awakened to it."
""")

mn("mn-angulimala", 86, "Angulimala stops", """
At that time there was a bandit named Angulimala in the realm of King Pasenadi of Kosala. He was cruel, his hands were bloody, he was given to killing and blows, and had no mercy on living things. Because of him villages were no longer villages, towns were no longer towns, and districts were no longer districts. He killed people again and again, and wore their fingers as a garland.

The Buddha took the road that led toward Angulimala. Cowherds, shepherds and farmers told him not to go. He walked on in silence.

Angulimala saw him coming from far off and thought: It is amazing. Ten men, twenty, thirty, forty and even fifty have gone along this road banded together, and still they fell into my hands. And now this ascetic comes alone, with no companion, as if he meant to force his way. What if I took his life? He took his sword and shield, strapped on his bow and quiver, and followed close behind.

But the Buddha worked it so that Angulimala, going with all his strength, could not catch up with him, though he was walking at his usual pace. Angulimala thought: It is amazing. I used to chase and catch a running elephant, a horse, a chariot, a deer. And I cannot catch this ascetic, who is only walking. He stood still and called out: "Stop, ascetic! Stop!"

"I have stopped, Angulimala. You stop too."

Angulimala thought: These ascetics speak the truth. Yet this one says that he has stopped, while he is walking. And he asked: "You are walking, ascetic, and you say: I have stopped. I have stopped, and you say that I have not. I ask you what this means."

"I have stopped, Angulimala, for good. I have laid down the stick toward every living being. You have no restraint toward things that breathe. So I have stopped, and you have not."

The bandit threw his sword and his weapons into a pit. He bowed at the Buddha's feet and asked to be taken in. And the Buddha said to him: "Come, monk."

THE KING

King Pasenadi rode out with five hundred horsemen to stop the bandit, and came first to the Buddha. "What if you were to see Angulimala, great king, with his hair and beard shaved off, in the ochre robe, a man who has given up killing, stealing and lying? What would you do to him?" "We would bow to him, sir, and rise from our seats for him, and see that he had robes, food and medicine, and lawful protection. But how could there be such restraint in so wicked a man?"

Angulimala was sitting not far away. The Buddha stretched out his right arm. "This, great king, is Angulimala." The king was afraid, and his hair stood on end. "Do not be afraid, great king. You have nothing to fear from him."

THE STONES

Later, when the monk Angulimala went into the town for alms, someone threw a clod of earth and it hit him. Someone threw a stick, and someone threw a stone. With his head split and the blood running, his bowl broken and his robe torn, he came to the Buddha. The Buddha saw him coming from far off and said: "Bear it, brahmin. Bear it. You are meeting here and now the fruit of what you did."
""")

mn("mn-night", 131, "One good night", """
Do not run after what is past,
do not long for what is not yet here.
The past has been left behind.
The future has not been reached.

But whatever is present,
see it clearly, there, and there.
Unmoved by it, unshaken,
know this, and let it grow.

Do today the work that is to be done.
Who knows? Death may come tomorrow.
There is no bargaining
with Death and his great army.

One who lives like this, awake,
not slackening by day or night,
has had one good night.
So says the quiet sage.
""", True)

# The King James Version
B = raw("10.txt")
def book(name, nxt): i = B.index("\n"+name, 9000); return " ".join(B[i:B.index("\n"+nxt, i+80)].split())
def verses(b, c, lo, hi): return " ".join(re.search(rf"(?<![\d:]){c}:{v} (.*?)(?= \d+:\d+ |$)", b).group(1).strip() for v in range(lo, hi+1))
ex, lev, deu, sam = book("The Second Book of Moses: Called Exodus", "The Third Book of Moses"), book("The Third Book of Moses: Called Leviticus", "The Fourth Book of Moses"), book("The Fifth Book of Moses: Called Deuteronomy", "The Book of Joshua"), book("The First Book of Samuel", "The Second Book of Samuel")
save("bible-law", "A king under the law", "Exodus, Leviticus, Deuteronomy and First Samuel, about 8th to 5th century BCE", "King James Version, 1611. A selection, with headings added", G+"10", ["AN EYE FOR AN EYE", verses(ex,21,22,27), "WITNESSES AND CROWDS", verses(ex,23,1,3), verses(ex,23,6,9), "THE CORNERS OF THE FIELD", verses(lev,19,9,18), verses(lev,19,33,36), "THE JUDGES", verses(deu,16,18,20), "THE KING", verses(deu,17,14,20), "WHAT A KING WILL TAKE", verses(sam,8,4,5), verses(sam,8,10,20)])
am, mic = book("Amos\n", "Obadiah\n"), book("Micah\n", "Nahum\n")
save("amos", "Let judgment run down as waters", "Amos, about 760 to 750 BCE, and Micah", "King James Version, 1611. A selection, with headings added", G+"10", ["FOR A PAIR OF SHOES", verses(am,2,6,8), "THE HOUSES OF HEWN STONE", verses(am,5,10,15), "YOUR FEAST DAYS", verses(am,5,21,24), "FALSE BALANCES", verses(am,8,4,7), "WHAT IS REQUIRED", verses(mic,6,6,8)])
mat = book("The Gospel According to Saint Matthew", "The Gospel According to Saint Mark")
save("sermon", "The Sermon on the Mount", "Gospel of Matthew, about 80 to 90 CE", "King James Version, 1611. A selection, with headings added", G+"10", ["WHO IS BLESSED", verses(mat,5,3,12), "ANGER", verses(mat,5,21,26), "THE OTHER CHEEK", verses(mat,5,38,48), "IN SECRET", verses(mat,6,1,6), "TOMORROW", verses(mat,6,24,34), "THE BEAM", verses(mat,7,1,5), verses(mat,7,12,12)])
t = raw("8.txt"); i = t.index("At this second appearing"); i = t.rfind("\n\n", 0, i); 
j = t.index("*** END", i); L = [p for p in paras(t[i:j]) if len(p) > 30]; end = next(k for k, p in enumerate(L) if "with all nations" in p); save("lincoln-second", "The second inaugural address", "Abraham Lincoln, March 4, 1865", "Complete", G+"8", L[:end+1])
t = raw("locke.txt"); t = re.sub(r"\[\d+\]", "", t)
save("locke-toleration", "What a government may not do", "John Locke, A Letter Concerning Toleration, 1689", "Translated from the Latin by William Popple. A selection", "https://en.wikisource.org/wiki/A_Letter_Concerning_Toleration", paras(between(t, "The commonwealth seems to me", "In the third place, the care of the salvation", False)))

# Class
t = raw("3300.txt"); save("smith-masters", "Masters and workmen", "Adam Smith, The Wealth of Nations, 1776", "Book one, from chapters 8 and 10", G+"3300", paras(between(t, "What are the common wages of labour", "of the ringleaders.")) + paras(between(t, "No society can surely be flourishing", "clothed, and lodged.")) + ["A CONSPIRACY AGAINST THE PUBLIC"] + paras(between(t, "People of the same trade seldom meet", "render them\n      necessary.")))
t = raw("61.txt"); i = t.index("BOURGEOIS AND PROLETARIANS", t.index("nursery tale")); save("manifesto", "Bourgeois and proletarians", "Karl Marx and Friedrich Engels, 1848", "The Communist Manifesto, chapter one, complete. Translated by Samuel Moore with Engels, 1888", G+"61", [re.sub(r"\s*\(\d\)|\s*\[\d\]", "", p) for p in paras(t[i:t.index("PROLETARIANS AND COMMUNISTS", i)])][1:-1])
t = raw("20666.txt"); t = between(t, "Your Honor, years ago", "I am prepared to receive your sentence."); D = [p.strip('"') for p in paras(t)]; save("debs", "Statement to the court", "Eugene V. Debs, September 18, 1918", "As printed in Scott Nearing, The Debs Decision, 1919", G+"20666", D)
t = raw("1017.txt"); i = t.index("THE chief advantage that would result"); save("wilde-soul", "The Soul of Man under Socialism", "Oscar Wilde, 1891", "The opening of the essay", G+"1017", paras(t[i:i+14000])[:-1][:16])

# Conflict
t = raw("15776.txt"); save("keynes-before", "Europe before the war", "John Maynard Keynes, 1919", "From The Economic Consequences of the Peace, chapter two", G+"15776", paras(between(t, "What an extraordinary episode", "nearly complete in practice.")))
o = raw("1034.txt").replace("stretch\\ed", "stretched").replace("but slew his son. . . .", "but slew his son,\n     And half the seed of Europe, one by one.");  # Gutenberg's copy lacks the last line
i = o.index("Bent double, like old beggars"); owen = o[i:o.index("Pro patria mori", i)+16]
j = o.index("So Abram rose"); par = o[j:o.index("Arms and the Boy", j)]
V = lambda t: ["\n".join(x.strip() for x in p.splitlines()) for p in re.split(r"\n\s*\n", t) if p.strip()]
save("owen", "Two poems from the trenches", "Wilfred Owen, 1917 and 1918", "Complete, with the last line of the second poem, which the source leaves out", G+"1034", ["DULCE ET DECORUM EST"]+V(owen)+["PARABLE OF THE OLD MEN AND THE YOUNG"]+V(par), True)
m = " ".join(strip(raw("mcm2.html")).split()); a = between(m, "The two districts of Mersina", "limits demanded by the Sherif of Mecca.")
s = " ".join(strip(raw("sp.html")).split()); s1 = between(s, "That France and Great Britain are prepared", "representatives of the Shereef of Mecca.")
b = " ".join(strip(raw("balf.html")).split()); b1 = between(b, "His Majesty's Government view with favour", "in any other country.")
save("three-promises", "Three promises about one land", "The British government, 1915 to 1917", "Extracts from the McMahon letter of October 24, 1915, the Sykes-Picot agreement of May 1916 and the Balfour Declaration, complete", "https://avalon.law.yale.edu/20th_century/sykes.asp", ["TO THE SHARIF OF MECCA, OCTOBER 1915"]+[x for x in re.split(r"(?= 1\. Subject)", a)]+["WITH FRANCE, IN SECRET, MAY 1916"]+[x.strip() for x in re.split(r"(?<=\.) (?=That in )", s1)]+["TO LORD ROTHSCHILD, NOVEMBER 1917", b1])
k = " ".join(strip(raw("lt.html")).split()); save("long-telegram", "The long telegram", "George F. Kennan, Moscow, February 22, 1946", "Extracts from parts two and five. Telegram style and errors as sent", "https://nsarchive2.gwu.edu/coldwar/documents/episode-1/kennan.htm", ["BACKGROUND", between(k, "At bottom of Kremlin's neurotic view", "political systems of Western countries."), "PRACTICAL DEDUCTIONS"]+re.split(r" (?=\(\d\) )", between(k, "(1) Soviet power, unlike that", "surely be regarded as assured.") if "surely be regarded as assured." in k else between(k, "(1) Soviet power, unlike that", "yet be regarded as assured."))+re.split(r" (?=\(\d\) )", k[k.index("(1) Our first step must be"):k.index("with whom we are coping.")+24]))
e = raw("eis4.txt"); save("eisenhower", "The farewell address", "Dwight D. Eisenhower, January 17, 1961", "The central part", "https://en.wikisource.org/wiki/Eisenhower%27s_farewell_address_(audio_transcript)", paras(between(e, "A vital element in keeping the peace", "agony of the battlefield.")))

# Influence and secrets
t = raw("6456.txt"); t = re.sub(r"\[Footnote:[^\]]*\]", "", t); save("lippmann", "The pictures in our heads", "Walter Lippmann, Public Opinion, 1922", "From chapter one", G+"6456", paras(between(t, "There is an island in the ocean", "burned the library at\nAlexandria.")) + paras(between(t, "In\nthe same way we can best understand the furies", "supposes to be the fact.")))
t = raw("78634.txt"); save("bernays", "Organizing chaos", "Edward L. Bernays, Propaganda, 1928", "The opening of the book", G+"78634", paras(between(t, "The conscious and intelligent manipulation", "opinion may be regimented.")))
t = raw("132.txt"); i = t.index("Chapter XIII. THE USE OF SPIES", 200000); x = re.sub(r"\[[^\[\]]*\]", "", re.sub(r"\[[^\[\]]*\]", "", t[i:t.index("*** END", i)])); x = re.sub(r"\[[^\[\]]*\]", "", x)
save("suntzu-spies", "The use of spies", "Sunzi, The Art of War, about 5th to 4th century BCE", "Chapter 13, translated by Lionel Giles, 1910, without his notes", G+"132", [p for p in re.split(r" (?=\d+\. [A-Z])", " ".join(p for p in paras(re.split(r'"Aids to Scouting', x)[0]) if not p.startswith("Chapter XIII") and "[" not in p).replace("aides-de- camp", "aides-de-camp"))])
t = raw("ar1.txt"); i = t.index("CHAPTER X. ASCERTAINING"); x = t[t.index("\n", i):t.index("[Thus ends Chapter X", i)]; x = re.sub(r"\s*\([^)]*\)", "", re.sub(r"[{}]", "", x)); save("arthashastra", "Testing the ministers", "Kautilya, Arthashastra, about 1st century BCE to 3rd century CE", "Book one, chapter 10, translated by R. Shamasastry, 1915. Sanskrit terms in brackets left out", "https://en.wikisource.org/wiki/Arthashastra/Book_I", paras(x))
t = raw("26184.txt"); save("sabotage", "How to ruin a meeting", "US Office of Strategic Services, 1944", "From the Simple Sabotage Field Manual, section 11", G+"26184", [p for p in paras(between(t, "(a) Organizations and Conferences", "Apply all regulations to the last letter."))])

# Fear
s = strip(raw("sen13r.html")); s = " ".join(s.split()); s = s[s.index("I know that you have plenty of spirit"):]; s = s.replace("​", "").replace("  ", " ")
cut = next(m for m in ["Farewell."] if m in s); s = s[:s.index(cut)+9]
def chunk(s, n=110):
    o, c = [], []
    for x in re.split(r"(?<=[.?!”]) (?=[A-Z“])", s):
        c.append(x)
        if sum(len(y.split()) for y in c) >= n: o.append(" ".join(c)); c = []
    return o+([" ".join(c)] if c else [])
save("seneca-fears", "On groundless fears", "Seneca, about 64 CE", "Letter 13 to Lucilius, translated by Richard M. Gummere, 1917. Paragraph breaks added", "https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_13", chunk(s))
t = raw("57342.txt"); i = t.index("EPICURUS TO MENŒCEUS, GREETING"); x = re.sub(r"\[\d+\]|\s*\([^)]*[α-ω][^)]*\)", "", t[i+31:i+16000]); x = x[:x.index("in no respect like a mortal")]+"in no respect like a mortal being.”"
save("epicurus", "Letter on happiness", "Epicurus, about 300 BCE", "Letter to Menoeceus, translated by C. D. Yonge, 1853", G+"57342", [p.strip("“") for p in paras(x)])
t = raw("104.txt"); save("fdr-fear", "The only thing we have to fear", "Franklin D. Roosevelt, March 4, 1933", "The opening of the first inaugural address", G+"104", paras(between(t, "This is a day of national consecration", "the people perish.")))
