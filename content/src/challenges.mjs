// kind: proof (has a definite solution) or essay (judged against criteria)
export default [
{id:'islanders',kind:'proof',title:'The muddy children',area:'Logic',level:2,ask:`Three children have been playing and all three have mud on their foreheads. Each can see the others but not themselves. A parent says, "At least one of you is muddy," and then asks again and again: "Do you know whether you are muddy?" They answer honestly, together, each time.

What happens at the first, second and third question? And here is the hard part: each child could already see two muddy faces, so what did the parent's announcement tell them that they did not know?`,hint:'Solve it for one muddy child, then for two.',solution:`With one muddy child, that child sees clean faces and knows at once. With two, each sees one muddy face and thinks: "If I were clean, they would have answered the first time." They did not, so both know at the second question. With three, everyone says no twice and **all three say yes at the third**.

The announcement added no new fact about the mud. It made the fact **common knowledge**: everyone knows it, everyone knows that everyone knows it, and so on. Before the announcement, A knew that B saw mud, but could not be sure that B knew that C saw any. Public statements matter even when they say what everybody already knows.`},
{id:'hats',kind:'proof',title:'One hundred hats',area:'Mathematics',level:3,ask:`One hundred people stand in a line. Each wears a red or a black hat and sees only the hats in front of them. Beginning at the back, each calls out one word, "red" or "black". Those who name their own hat correctly go free. They may agree on a plan beforehand.

Find a plan that is certain to save at least 99. Prove that it works.`,hint:'The person at the back cannot save themselves for certain. What single bit of information could they give to everyone else?',solution:`The person at the back counts the red hats they see and says "red" if the number is **odd** and "black" if it is even. They have a 50 percent chance for themselves.

The next person sees all the hats in front and knows whether the total should be odd or even. If the parity of what they see does not match, their own hat is red. They say so. Everyone in front heard every answer, so each can subtract the reds already called and do the same sum. By induction, all 99 are right.

What to take from it: one shared bit, agreed in advance, is worth more than any amount of individual cleverness.`},
{id:'root2',kind:'proof',title:'A number that is not a fraction',area:'Mathematics',level:2,ask:`Prove that no fraction a/b, with whole numbers a and b, squares to exactly 2.

Do not look it up. If you once knew the proof and have lost it, rebuild it.`,hint:'Suppose the fraction is in lowest terms. What can you say about whether a is even?',solution:`Suppose (a/b)² = 2 with a/b in lowest terms. Then a² = 2b², so a² is even, so **a is even** (an odd number squared is odd). Write a = 2c. Then 4c² = 2b², so b² = 2c², and **b is even** as well. But then a and b share the factor 2, and the fraction was not in lowest terms. That is a contradiction, so no such fraction exists.

Check that you justified the step "a² is even, so a is even". That is where most attempts have a hole.`},
{id:'onee',kind:'proof',title:'Where 37 percent comes from',area:'Probability',level:3,ask:`In the optimal stopping lesson you were told to look at the first 37 percent of the options. Derive it.

Let x be the share that you look at without choosing. For a very large number of options, find the probability of ending up with the single best one, and then find the x that makes it largest.`,hint:'Suppose the best option is at position t, later than x. You win if the best of everything before t was in your looking phase. How likely is that?',solution:`If the best option sits at position t > x, you win exactly when the best of all the earlier options fell in the looking phase. That has probability x/t. The best option is equally likely to be anywhere, so

P(x) = ∫ from x to 1 of (x/t) dt = x · ln(1/x) = −x ln x.

Its derivative is −ln x − 1, which is zero when ln x = −1, so **x = 1/e ≈ 0.368**. Putting that back in gives P = 1/e as well: the share you look at and your chance of success are the same number.`},
{id:'tworounds',kind:'proof',title:'The second test',area:'Probability',level:2,ask:`A condition affects 10 people in 1,000. A test catches 80 percent of cases and wrongly flags 10 percent of healthy people. You test positive. You take the same test again and are positive again.

1. If the two results are independent, how likely is it that you have the condition?
2. Give a realistic reason why they might not be independent. Which way does that move the answer?`,hint:'Count people through both rounds.',solution:`Of 10 with the condition, 8 test positive once and 6.4 twice. Of 990 without it, 99 test positive once and 9.9 twice. So 6.4 / (6.4 + 9.9) ≈ **39 percent**. After one test it was about 7.5 percent. After two, it is still less likely than not.

They are probably not independent. If something about you, such as a medication or another condition, caused the first false alarm, it will cause the second. Then the second positive adds much less, and the true answer lies **between** 7.5 and 39 percent. Repeating the same measurement is not the same as getting a second opinion.`},
{id:'managers',kind:'proof',title:'Ten years of genius',area:'Probability',level:1,ask:`Ten thousand fund managers have no skill at all. Each year each has an even chance of beating the market.

1. How many will have beaten it ten years in a row?
2. A magazine interviews them. What will they say?
3. What evidence would convince you that a particular one was skilled?`,hint:'Halve it ten times.',solution:`10,000 / 2¹⁰ = 10,000 / 1,024 ≈ **10**.

They will describe their method, their discipline and their morning routine, sincerely. Nobody will interview the other 9,990. That is selection on the outcome.

Good evidence would be a prediction made **in advance** about someone picked before their record was known; a result far beyond what the number of competitors would produce by luck; or a mechanism that can be tested by itself. "He has done it ten times" is not enough until you know how many people were trying.`},
{id:'army',kind:'proof',title:'Feed the army',area:'Estimation',level:2,ask:`Ibn Khaldun doubted reports of an army of 600,000 men. Show his doubt with numbers.

Estimate the food such an army needs each day, the animals needed to carry it, and the length of the column on the road. State every assumption. You are aiming for the right power of ten.`,hint:'A person on the march needs about 1 kilogram of grain a day. A camel carries roughly 200 kilograms, and it eats too.',solution:`**Food:** about 1 kg of grain each gives 600,000 kg, or 600 tonnes a day.
**Animals:** at 200 kg a camel, 3,000 loads every day. If supplies are ten days away, there and back, tens of thousands of camels are on the road at any time, before counting their own fodder and water.
**Length:** marching four abreast with 1.5 metres between rows, 150,000 rows stretch for 225 km. At 25 km a day the rear would set out nine days after the front.

Any similar chain is good. Check it for one thing: did you state your assumptions before you saw where they led?`},
{id:'kellyproof',kind:'proof',title:'How a good bet ruins you',area:'Risk',level:3,ask:`You win 60 percent of the time at even odds and stake a fixed fraction f of what you have each time.

1. Write down the long-run growth rate per bet as a function of f.
2. Find the f that makes it largest.
3. Show that at double that f you make no progress, although every bet is in your favor.`,hint:'Wealth multiplies, so average the logarithms.',solution:`After many bets, wealth is multiplied by (1+f) about 60 percent of the time and by (1−f) about 40 percent of the time. So growth per bet is g(f) = 0.6 ln(1+f) + 0.4 ln(1−f).

Setting g′(f) = 0.6/(1+f) − 0.4/(1−f) = 0 gives 0.6(1−f) = 0.4(1+f), so **f = 0.2**. There g ≈ 0.0201, about 2 percent per bet.

At f = 0.4: 0.6 × 0.3365 + 0.4 × (−0.5108) ≈ 0.2019 − 0.2043 ≈ **−0.002**. You go slightly backward. The expected value of each bet is still +8 percent of your wealth. Averages across many people and the experience of one person over time are different things.`},
{id:'gettier',kind:'essay',title:'Right by accident',area:'Knowledge',level:2,ask:`For a long time philosophers said that knowledge is justified true belief. In 1963 Edmund Gettier needed three pages to show that this is not enough.

Invent your own case, from your own life or work, in which someone has a belief that is true and well justified and still does not **know** it. Then say what is missing, and test your answer on a second case. (200 to 300 words)`,criteria:['The belief is true','The person has good reasons for it','It is nevertheless true by luck','A proposed missing ingredient is stated in one sentence','The proposal is tested on a second case, and its weakness is admitted'],hint:'A stopped clock is right twice a day.'},
{id:'steel300',kind:'essay',title:'The view you find most mistaken',area:'Fairness',level:2,ask:`Choose the political or moral position that you find most mistaken, held by serious people. Write its best case in 300 words, in the first person.

No irony, no signals to your own side, and no "some would say". Someone who holds the view should want to share it.`,criteria:['A holder of the view would recognize it and sign it','It rests on their strongest reason and not on their most common one','It names a real cost of the opposing view','No motive is attributed that they would deny','There is no hint of the author\'s disagreement'],hint:'Begin with what they are trying to protect.'},
{id:'three-schools',kind:'essay',title:'Three doctors for one patient',area:'Comparison',level:3,ask:`Epictetus says: want only what is up to you. The Buddhist discourse says: do not shoot the second arrow. Laozi says: do not force.

They sound alike. They are not. Take one real difficulty of yours and write what each would prescribe. Then find the point at which they **contradict** each other, and say whom you believe. (400 words)`,criteria:['Each prescription follows from that school and not from general calm advice','At least one real contradiction is identified','The author takes a side','The side taken is given a reason and a cost','The difficulty is specific'],hint:'Ask each of them what the self is, and what it should want.'},
{id:'dissent',kind:'essay',title:'Decide, then dissent',area:'Ethics',level:3,ask:`A man with severe schizophrenia lives in a tent. He is not dangerous. He refuses medication and says clearly that he prefers his life as it is. Last winter he lost two toes to frostbite. You must recommend: seek a conservatorship, or do not.

Write your recommendation in 200 words. Then, as the Talmud does, record the **dissent** in 200 words, at full strength, for a later court to use.`,criteria:['A clear decision is made','The decision states what evidence it depends on','The dissent is as strong as the decision','The man is present in it as a person who might read this','It says what new fact would change the outcome'],hint:'What would he say if he read each of your two texts?'},
{id:'one-line',kind:'essay',title:'One line, 250 words',area:'Close reading',level:2,ask:`Choose **one line** from anything in the library. Write 250 words about only that line: its order, its sound, what it leaves out, and what would be lost if you changed one word.

You may not summarize the work, mention the author's life or say how the line makes you feel until the final sentence.`,criteria:['It stays with a single line','It makes claims that can be checked against the words','It tries at least one substitution and describes what is lost','It notices something that is not obvious at first reading','The final sentence is earned'],hint:'Copy the line by hand first.'},
{id:'own-theory',kind:'essay',title:'What would prove you wrong?',area:'Self-examination',level:3,ask:`Write your current theory of what is wrong with how you think. One paragraph, as specific as you can make it.

Then treat it as Popper would. What does it predict that you will do in the next two weeks? What would you see if it were false? What rival theory explains the same facts? (300 words)`,criteria:['The theory names behavior and not only a trait','It makes at least two predictions that another person could check','It says what would count against it','A real rival explanation is considered','It avoids both flattery and cruelty'],hint:'"I am lazy" is a verdict. What would a camera see?'},
{id:'koan-week',kind:'essay',title:'Seven days with one koan',area:'Attention',level:3,ask:`Choose one of the eleven koans in the library. Carry it for seven days. Each evening write **one line** about where it turned up: in a queue, in an argument, in the shower.

On the eighth day write 200 words. You may not say what the koan means. Say what it did.`,criteria:['There are seven dated lines, and at least one is dull','The koan is not explained or turned into a moral','At least one ordinary event is described exactly','The writer admits at least one attempt to be clever','The final text could not have been written on the first day'],hint:'If you have an answer on day two, that is only the first thing you will have to put down.'},
{id:'own-parable',kind:'essay',title:'Write a parable against yourself',area:'Parables',level:3,ask:`Nathan told David a story and David condemned himself. Do the same for yourself.

Write a parable of at most 250 words about a stranger who does what you do. Give the stranger your best reasons. Then give it to a friend, without comment, and ask them who was in the wrong.`,criteria:['The case is really like the writer\'s own','The stranger is given honest and strong reasons','No moral is stated','There is at least one concrete object that carries the meaning','A reader reached a verdict, and it is reported even if unwelcome'],hint:'Change the trade, the country and the century. Keep the lamb.'},
{id:'translate',kind:'essay',title:'Translate one poem three ways',area:'Poetry',level:2,ask:`Take a short poem in a language you know, or one from the library with its literal sense. Translate it three times: once keeping the **images**, once keeping the **sound**, and once keeping the **tone** and changing anything else you need to.

Then write 150 words: what did each version have to give up? Which would you send to someone who had just lost a parent?`,criteria:['The three versions differ in kind and not only in wording','Each stated loss can be found in the text','The writer notices something in the original that no version kept','A choice is made for the reader in grief, with a reason','No version is padded to explain the poem'],hint:'Begin with the version you think you will do badly.'},
{id:'three-looks',kind:'essay',title:'One picture, three visits',area:'Art',level:2,ask:`Choose one work from the library. Look for ten minutes on three different days. Write 100 words each time **before** you reread the earlier notes. Read the lesson or the museum\'s page only after the second visit.

Finish with 100 words on what changed: the picture, your knowledge, or you.`,criteria:['The three texts are visibly different','The first describes what is there before saying what it means','The effect of the historical information is named exactly','At least one first impression survives the facts','The writer\'s own week has left a trace in one of the visits'],hint:'On the third visit, begin in the corner you have never looked at.'},
{id:'four-sources',kind:'proof',title:'Four sources who agree',area:'Evidence',level:3,ask:`Before the Iraq war, American analysts believed that a source called Curveball was confirmed by three other people. All four reports fell apart later or proved to be in trouble. This problem asks how much agreement is worth.

You think a claim has a 20 percent chance of being true. A source says it is true. Such a source says "true" 80 percent of the time when the claim is true, and 20 percent of the time when it is false.

1. How sure should you be after one report? After four **independent** ones?
2. How sure should you be if three of the four only repeat the first?
3. You are 90 percent sure that the four are independent. There is a 10 percent chance that all repeat one source. How sure should you be now?
4. The hard part: keep that 10 percent and let the number of agreeing sources grow without end. Does your confidence keep rising? Prove your answer.`,hint:'Work in odds. For the third part, find the probability of "four times yes" if the claim is true, and again if it is false. Each is a mixture of two cases.',solution:`**One report.** The odds start at 20 to 80, or 1 to 4. A report multiplies them by 0.8/0.2 = 4. That gives 1 to 1: **50 percent**. Four independent reports multiply by 4 four times, which is 256, so the odds are 64 to 1: about **98.5 percent**.

**Three echoes.** Repetition adds nothing. You are back at **50 percent**, with a much thicker file.

**A ten percent doubt.** If the claim is true, four yeses have probability 0.1 · 0.8 + 0.9 · 0.8⁴ = 0.449. If it is false, 0.1 · 0.2 + 0.9 · 0.2⁴ = 0.0214. The ratio is about 21 and not 256. The odds are about 5 to 1: **84 percent**. A small doubt about independence has destroyed most of the evidence.

**Without end.** With n sources the ratio is (0.08 + 0.9 · 0.8ⁿ) / (0.02 + 0.9 · 0.2ⁿ). Both powers go to zero, so the ratio goes to 0.08/0.02 = **4**, the value of a single report. In between it rises to its peak at four sources, about 21, and then falls: about 18 at five, about 9 at ten. Beyond the peak, each new voice makes it more likely that you are hearing one voice.

The reason is that honest, independent sources are sometimes wrong. If a source errs one time in five and nobody ever disagrees, something other than the truth is making them agree. The Talmud has a rule that looks like this: a court that votes unanimously to convict in a capital case must acquit. The reason given there is a different one, that nobody is left to look for a defense, but the suspicion of perfect agreement is shared.

What to take from it: before you count the sources, ask where each one got it.`,src:[['Commission on the Intelligence Capabilities of the United States Regarding Weapons of Mass Destruction, chapter 1, 2005','https://www.govinfo.gov/content/pkg/GPO-WMD/pdf/GPO-WMD-1-6.pdf'],['Babylonian Talmud, Sanhedrin 17a','https://www.sefaria.org/Sanhedrin.17a']]},
{id:'why-fight',kind:'proof',title:'Why fight at all?',area:'Conflict',level:3,ask:`Two states dispute something worth 1 in total. If they fight, A wins all of it with probability p, and otherwise B does. War costs A the amount a and B the amount b, both above zero. Each side wants the largest expected share.

1. Prove that there is always a division that **both** prefer to war. How wide is the range of such divisions?
2. So why do wars happen? Let a = b = 0.1. B knows its own strength: p is 0.7 if B is weak and 0.4 if B is strong. A thinks that both are equally likely. A makes one demand, and B accepts or fights. What should A demand, and how likely is war? Why can a strong B not simply say that it is strong?
3. Now nobody has a secret, but the balance is shifting. The prize is worth 1 this year and 1 again next year. This year p is 0.1. Next year it will be 0.9. A war this year settles both years and costs each side 0.1 once. Show that B will attack now, even if A offers B **everything** this year.`,hint:'War is worth p minus a to A. What is it worth to B? In the third part, ask what A can be counted on to demand next year.',solution:`**The range.** War is worth p − a to A and (1 − p) − b to B. Let A get x, and B the rest. A prefers the deal if x > p − a. B prefers it if 1 − x > 1 − p − b, that is, x < p + b. Any x between p − a and p + b (and between 0 and 1) will do. The range is **a + b** wide, the total cost of the war, unless it is cut off at 0 or 1. It is never empty, since x = p always works: each side gets what it expected from the war and saves the cost. War burns something that could have been shared.

**A secret.** A weak B accepts any demand up to 0.7 + 0.1 = 0.8, a strong B only up to 0.5. If A demands 0.5, it gets 0.5 for certain. If it demands 0.8, it gets 0.8 half the time and otherwise a war worth 0.4 − 0.1 = 0.3, which makes **0.55** on average. So a rational A demands 0.8, and war comes with probability **one half**, although a deal existed in both cases. A strong B can say so, but a weak B would say exactly the same. Words that cost nothing prove nothing. Only an act that a weak B could not afford would inform A.

**A promise nobody can keep.** If B fights now, it expects 2 · 0.9 − 0.1 = **1.7**. If it waits, it gets at most 1 this year. Next year A can get 0.9 − 0.1 = 0.8 by fighting, so B can be sure of no more than 0.2. Together that is **1.2** at most. B attacks. A would gladly promise to stay modest next year, and both would be better off, but nobody can hold A to it.

These are two of the explanations in James Fearon's article of 1995. The third is a prize that cannot be divided. The model leaves out a great deal: leaders who gain from a war that ruins their country, honor, hatred, and plain error. Test it on one war from the conflict path and say what it fails to explain.`,src:[['Rationalist Explanations for War, by James Fearon, International Organization, 1995 (abstract)','https://www.cambridge.org/core/journals/international-organization/article/abs/rationalist-explanations-for-war/E3B716A4034C11ECF8CE8732BC2F80DD'],['Bargaining model of war, with its critics','https://en.wikipedia.org/wiki/Bargaining_model_of_war']]},
{id:'bakery',kind:'proof',title:'One oven, two bakers',area:'Class',level:2,ask:`An owner has an oven. Two equally good bakers have none. The oven with one baker earns 90 a day, and with both it earns 100. Without the oven the bakers earn nothing, and without a baker so does the owner.

1. A division of the 100 is **stable** if no group could walk away and do better alone. Prove that in every stable division each baker gets at most 10.
2. Now pay each person their average contribution: imagine the three arriving in every possible order, and give each what they add on arrival. Who gets what?
3. The bakers form a union and only work together. The owner and the union each get nothing without the other, and they split evenly. Who gets what?
4. The bread and the work are the same in all three cases. Which of these wages, if any, is what a baker **deserves**?`,hint:'For the first part, look at the group made of the owner and only one baker.',solution:`**Stable.** The owner and the first baker can earn 90 by themselves, so together they must get at least 90. That leaves at most 10 for the second baker. Exchange the two bakers, and the same holds for the first. So each gets **at most 10**, and the owner at least 80. Nobody has to be cruel. It is enough that each baker can be replaced by the other.

**Average contribution.** There are six orders. The owner adds nothing when first (two orders), 90 when second (two) and 100 when third (two). That averages 380/6, about **63.3**. The bakers share the rest, about **18.3** each. This is the Shapley value, the only rule that meets four simple conditions, among them that equal contributors get equal pay.

**Union.** 50 to the owner and **25** to each baker.

**Deserves.** So 10, 18.3 and 25, for the same loaf. That shows that "paid what they contribute" has no single meaning when people produce **together**. The tenth of the output that disappears if one baker leaves is not the same as what that baker makes.

It does not show that the highest wage is the just one. You still have to ask where the oven came from, who bears the loss in a bad year, and what happens to a third baker whom the union keeps out. A defender of markets will add that high profit brings a second oven, and then the owners compete for bakers. A socialist will ask why the oven belongs to one person at all. The mathematics has not settled the dispute. It has shown where it is.`,src:[['Shapley value','https://en.wikipedia.org/wiki/Shapley_value'],['Exploitation, Stanford Encyclopedia of Philosophy','https://plato.stanford.edu/entries/exploitation/']]},
{id:'kali-test',kind:'essay',title:'The maid\'s experiment, on yourself',area:'Middle Discourses',level:2,ask:`In the Simile of the Saw, the maid Kali tests whether her calm lady is calm, or only undisturbed. Choose **one good quality** that you believe you have. Patience, honesty, fairness, curiosity.

Before anything happens, write down: in which situations has it never been tested? What exactly would you do in such a situation if you did not have it? Then watch for two weeks. Do not provoke anybody, and do not arrange a test at someone else's cost.

Write 300 words on what you found. Include the case that speaks most clearly against you.`,criteria:['The quality is described as behavior that another person could see','What would count against it was written down before the two weeks','At least one untested situation is named honestly','One real event is told exactly, with what was said','The conclusion claims no more than two weeks can show'],hint:'Look at the hours when you are tired, late, or talking to someone who can do nothing for you.',src:[['Middle Discourses 21, the Simile of the Saw','https://suttacentral.net/mn21']]},
{id:'public-reasons',kind:'essay',title:'A law without its scripture',area:'Law and faith',level:3,ask:`Choose one law or legal custom that has a religious history: a weekly day of rest, the ban on usury, marriage, the oath in court, rules about the beginning or the end of life.

In 200 words, defend it or attack it with **public reasons** only, reasons that a citizen of any religion or none could weigh. Then take 200 words for a believer who answers: "You have demanded that I leave my real reasons at the door, and you have kept yours." Make that answer as strong as you can.

End with one sentence: what did your first text quietly take on faith?`,criteria:['The first text would make sense to someone who does not share the writer\'s worldview','It avoids using "that is religious" as an argument by itself','The believer is given a reason and not merely a feeling','The believer\'s answer finds a real weak point in the first text','The last sentence names a value that the writer cannot prove'],hint:'Words such as dignity, harm and equality are good places to look for a hidden premise.',src:[['Public Reason, Stanford Encyclopedia of Philosophy','https://plato.stanford.edu/entries/public-reason/']]},
{id:'frightened-friend',kind:'essay',title:'A letter to someone who is afraid',area:'Fear',level:2,ask:`A friend writes to you at night: the news is unbearable, everything is getting worse, and they no longer see the point of planning anything.

Answer in 250 words. You may not write that it will be all right, and you may not write that they are right to despair. Every claim about the state of the world has to be one that you have **checked today**, with its source. Include one thing that they can do before Friday.

Then write 50 words that you do not send: which sentence was meant to calm you and not them?`,criteria:['The fear is taken seriously before anything is corrected','Every factual claim has a source and a date','It contains neither a promise nor a prophecy of doom','The action is small, definite and within the friend\'s reach','The unsent lines admit something about the writer'],hint:'Begin with what they wrote, and not with what you know.'},
{id:'sunzi',kind:'proof',title:'Master Sun counts without counting',area:'Mathematics from Sumer',level:2,ask:`A problem from a Chinese handbook that is roughly 1,600 years old. Its exact date is disputed. There is an unknown number of things. Count them in threes, and 2 are left over. In fives, 3 are left over. In sevens, 2 are left over. How many are there?

1. Find the smallest answer, and then **all** answers.

2. Master Sun gives a recipe for any remainders: multiply the first by 70, the second by 21, the third by 15, add them up, and take away 105 as often as you can. Explain why just these three numbers do it.`,hint:'What remainders does 70 leave when you divide it by 3, by 5 and by 7? Then ask the same about 21 and 15.',solution:`1. The smallest answer is **23**. If two numbers both fit, their difference can be divided by 3, by 5 and by 7. These have no common factor, so it can be divided by 105. All answers are 23, 128, 233, and so on.

2. Each number is a switch that works on one count only. 70 leaves 1 in threes and nothing in fives or sevens. 21 leaves 1 in fives and nothing in threes or sevens. 15 leaves 1 in sevens and nothing in the others. So 70 times the first remainder sets the first count and disturbs neither of the others.

Here: 140 + 63 + 30 = 233, and 233 minus 105 minus 105 is 23.

What to take from it: when three conditions seem tangled, look for a move that changes one of them and leaves the others alone. That is most of engineering, and a good part of negotiation.`,src:[['Sun Zi, MacTutor','https://mathshistory.st-andrews.ac.uk/Biographies/Sun_Zi/']]},
{id:'two-roots',kind:'proof',title:'The equation with two answers',area:'Mathematics from Sumer',level:2,ask:`Al-Khwarizmi's second kind of equation: "a square and twenty-one are equal to ten roots".

1. Solve it with a **drawing**, not with the school formula. Cut and move areas.

2. This time there are two answers, and both are lengths. Where does the drawing let in the second one?

3. Put another number in the place of 21. For which numbers is there no answer at all? Prove it from the drawing.`,hint:'Draw a rectangle with one side x and the other 10. Mark the middle of the side of length 10. The square on half of it has the area 25.',solution:`1. A rectangle x by 10 consists of the square x by x and a remainder x by (10 minus x), and this remainder is 21. So we want two lengths that add up to 10 and enclose 21. Let them be 5 plus d and 5 minus d. Cut and move the pieces: their rectangle is the square on 5 with a small square on d missing. So 25 minus the square on d is 21, and d is 2. The lengths are **3 and 7**.

2. The unknown may be the shorter side or the longer one. The drawing does not say which. Check: 9 + 21 = 30 and 49 + 21 = 70.

3. The square on d cannot be less than nothing. So the number can be at most **25**, the square on half the roots. At exactly 25 both sides are 5, and there is one answer. Above that there is none: of all rectangles with the same border, the square is the largest.

What to take from it: "no answer" is a result here, and the picture shows the reason. The formula only shows a root that cannot be taken.`,src:[['The Algebra of Mohammed ben Musa, translated by Frederic Rosen, 1831','https://archive.org/details/algebraofmohamme00khuwuoft']]},
{id:'scribe-fractions',kind:'proof',title:'Can the scribe divide everything?',area:'Mathematics from Sumer',level:3,ask:`Egyptian scribes wrote nearly every fraction as a sum of **different** fractions with a one on top: 7/8 is 1/2 + 1/4 + 1/8.

1. Write 4/13 in this way.

2. Prove that it works for **every** fraction between 0 and 1. Your method has to come to an end every time. That is the part on which most first attempts fail.`,hint:'Always take away the largest unit fraction that fits. Then look only at the top of what is left.',solution:`1. The largest unit fraction that fits into 4/13 is 1/4. It leaves 3/52. The largest in that is 1/18, which leaves 1/468. So 4/13 = 1/4 + 1/18 + 1/468. Other answers are possible.

2. Take a/b, with a less than b, and the smallest n for which 1/n still fits. What is left is (an minus b) over bn.

Because n is the smallest, 1/(n minus 1) was too large: a/b is less than 1/(n minus 1). So a(n minus 1) is less than b, which means that an minus b is **less than a**. The top gets smaller at every step. It is a whole number and never below 0, so after at most a steps nothing is left.

The fractions are all different: what is left is less than 1/(n minus 1) minus 1/n. For n of at least 2 this is no more than 1/n. So the same fraction cannot fit a second time.

What to take from it: to prove that a process ends, look for a quantity that shrinks at every step and cannot shrink forever. And notice the price: for 5/121 this method runs to a denominator with 25 digits, though there are short answers. Certain is not the same as good.`,src:[['Egyptian Fraction, MathWorld','https://mathworld.wolfram.com/EgyptianFraction.html']]},
{id:'false-diagonal',kind:'proof',title:'A proof that proves too much',area:'Mathematics from Sumer',level:3,ask:`Cantor's diagonal shows that no list contains all the decimal numbers between 0 and 1. Someone writes to you:

"The same proof shows that no list contains all the **fractions**. Write them as decimals, one under another. Change the first digit of the first, the second digit of the second, and so on. The new number is not on the list. So the fractions cannot be listed either."

1. Show that the fractions **can** be listed.

2. So the letter contains a mistake. In which sentence is it, exactly? Every single step sounds just like Cantor's.`,hint:'The new number is indeed not on the list. What would have to be true of it for that to be a problem?',solution:`1. Sort the fractions by the sum of top and bottom: first 1/2, then 1/3, then 1/4 and 2/3, then 1/5, and so on, leaving out repeats such as 2/4. For every sum there are only finitely many, so each fraction gets its turn. The list is complete.

2. The mistake is in the last sentence, in the word **so**. The new number is really not on the list. But that harms the list only if the number is a fraction, and nobody has shown this. A decimal number is a fraction exactly when its digits repeat from some point on. The diagonal gives no reason to expect that. In fact, since the list is complete, we now know that the new number is **not** a fraction. The argument has not refuted the list. It has produced an irrational number.

With Cantor the step is sound, because every row of digits is a decimal number and therefore belonged on his list. (One detail: 0.4999... and 0.5000... are the same number, so avoid the digits 0 and 9 when you make the changes.)

What to take from it: if an argument also proves something false, one of its steps is broken, even if you cannot yet see which. Try good arguments on cases where you know the answer.`,src:[['Set Theory, Stanford Encyclopedia of Philosophy','https://plato.stanford.edu/entries/set-theory/']]},
{id:'salmon-sum',kind:'proof',title:'How much of it is true?',area:'The brain',level:2,ask:`A laboratory tests whether brain areas are linked with traits of character. Suppose that **1 in 10** of the links it tests is real. If there is no link, a test still reports one 5 percent of the time. If there is one, a small study finds it only 20 percent of the time.

1. It runs 20 tests on links that do not exist. How likely is at least one "discovery"?

2. The laboratory publishes everything that came out positive. What share of its discoveries is real?

3. Now it uses many more people and finds 80 percent of the real links. What share is real now, and what does this say about where the money should go?`,hint:'For part 2, imagine 1,000 tests and count the four groups.',solution:`1. The chance that all 20 stay quiet is 0.95 to the power of 20, about 36 percent. So the chance of at least one false alarm is about **64 percent**. This is how one finds thoughts in a dead salmon.

2. Of 1,000 tests, 100 are of real links, and 20 of these are found. The other 900 give 45 false alarms. Real: 20 out of 65, about **31 percent**. More than two thirds of the discoveries are wrong, although nobody has cheated and each test was "significant".

3. Now 80 real ones stand against the same 45. Real: 80 out of 125, **64 percent**. A small study does not only miss a good deal. It also makes the things that it does find less believable.

What to take from it: "significant" answers the question of how often one would see this if nothing were there. You wanted to know how likely it is that something is there. For that you need two more numbers, and they are seldom in the article.

The numbers here were chosen to make the point. They are not measurements of a real laboratory.`,src:[['Why Most Published Research Findings Are False, John Ioannidis, 2005','https://doi.org/10.1371/journal.pmed.0020124']]},
{id:'where-line',kind:'essay',title:'Your line, held to',area:'Society of mind',level:3,ask:`Write down in **one sentence** what a being must have or be able to do for you to say: there is someone there, and it matters what I do to them.

Then hold it against six cases: a person in deep, dreamless sleep. A newborn child. An octopus. A bee. A patient who shows no reaction. A language model that writes that it is afraid.

For each: what does your sentence say, and do you accept that? You have 400 words. You may change the sentence **once**. If you do, say which case forced you to, and check whether the change is a reason or merely a rescue.`,criteria:['The first sentence is clear enough that someone else could apply it','All six cases are decided by the sentence and not by feeling','At least one result is unwelcome and is left standing or answered','Not knowing is told apart from knowing that there is nothing','It says what follows for action, at least in one case'],hint:'Most sentences either let the language model in or shut the newborn out. Start there.',src:[['Animal Consciousness, Stanford Encyclopedia of Philosophy','https://plato.stanford.edu/entries/consciousness-animal/']]},
{id:'no-in-advance',kind:'essay',title:'A no, written in advance',area:'Revolt and obedience',level:2,ask:`La Boétie says that a tyrant has only the hands that we lend. In Milgram's laboratory people did not refuse because no single step seemed large enough.

Think of a place where you follow instructions: work, an office, a group, a family. Write down, in 300 words, **the point at which you would stop**. Describe it so that you could not talk yourself out of it: what exactly is asked, by whom, of whom. Then describe the three steps that lead up to it, each of which would look harmless.

Close with the sentence that you would say, word for word, and what it would cost you.`,criteria:['The point is an observable event and not a feeling','The three steps are believable, and each one is only a little worse','The people who give the instructions are not drawn as monsters','The sentence can be said aloud in under ten seconds','The cost is named honestly, including who else would have to bear it'],hint:'Ask what you are already doing today that you would have found odd five years ago.',src:[['On the voluntary servitude, La Boétie','https://en.wikipedia.org/wiki/Discourse_on_Voluntary_Servitude']]},
];
