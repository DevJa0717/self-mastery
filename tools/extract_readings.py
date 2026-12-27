"""Builds content/readings/*.json from Project Gutenberg plain-text files (public domain in the US).
Usage: python3 tools/extract_readings.py <folder with <gutenberg-id>.txt files>"""
import re, json, sys, pathlib
SRC = pathlib.Path(sys.argv[1]); OUT = pathlib.Path(__file__).parent.parent / "content/readings"; OUT.mkdir(parents=True, exist_ok=True)
# id, title, author, credit, gutenberg id, start regex, end regex, include end line, verse
R = [
 ("tolstoy-land","How Much Land Does a Man Need?","Leo Tolstoy, 1886","Translated by Louise and Aylmer Maude",6157,r"^HOW MUCH LAND DOES A MAN NEED\?",r"he needed\.$",True,False),
 ("chekhov-misery","Misery","Anton Chekhov, 1886","Translated by Constance Garnett",1732,r"^MISERY$",r"^CHAMPAGNE$",False,False),
 ("melville-bartleby","Bartleby, the Scrivener","Herman Melville, 1853","",11231,r"^I am a rather elderly man",r"^\*\*\* END",False,False),
 ("gilman-wallpaper","The Yellow Wall-Paper","Charlotte Perkins Gilman, 1892","",1952,r"^It is very seldom that mere",r"^\*\*\* END",False,False),
 ("dickinson-madness","Much madness is divinest sense","Emily Dickinson, written about 1862","The 1890 printing, whose editors regularised her punctuation",12242,r"^Much madness is divinest sense$",r"^XII\.$",False,True),
 ("leacock-career","My Financial Career","Stephen Leacock, 1910","",6340,r"^_My Financial Career_",r"^_.+_$",False,False),
 ("johnson-husker","The Corn Husker","E. Pauline Johnson (Tekahionwake)","From Flint and Feather",5625,r"^THE CORN HUSKER",r"^PRAIRIE GREYHOUNDS",False,True),
 ("johnson-wife","A Cry from an Indian Wife","E. Pauline Johnson (Tekahionwake)","From Flint and Feather. The title and vocabulary are of their time",5625,r"^A CRY FROM AN INDIAN WIFE",r"^DAWENDINE",False,True),
 ("tagore-postmaster","The Postmaster","Rabindranath Tagore, 1891","From Mashi and Other Stories (1918)",34757,r"^THE POSTMASTER",r"^THE RIVER STAIRS",False,False),
 ("cather-paul","Paul's Case","Willa Cather, 1905","",13555,r"^Paul's Case$",r"^A Wagner Matin",False,False),
 ("montaigne-cannibals","Of Cannibals","Michel de Montaigne, about 1580","Translated by Charles Cotton",3600,r"^OF CANNIBALS$",r"^CHAPTER XXXI$",False,False),
 ("epictetus-one","The Enchiridion, chapters I to V","Epictetus, about 125 CE","Translated by Thomas Wentworth Higginson",45109,r"^There are things which are within our power",r"^\s*VI$",False,False),
 ("seneca-shortness","Of the Shortness of Life, chapters I to III","Seneca, about 49 CE","Translated by Aubrey Stewart",64576,r"^OF THE SHORTNESS OF LIFE\.",r"^IV\. ",False,False),
 ("mill-dissent","On Liberty, close of chapter II","John Stuart Mill, 1859","",34901,r"^We have now recognised the necessity",r"^(FOOTNOTES|CHAPTER III)",False,False),
 ("keats-letter","The negative capability letter (extract)","John Keats, December 1817","From Sidney Colvin's edition of the letters",35698,r"^Christmas pantomime\. I had not a dispute",r"^Shelley's poem",False,False),
]
index = []
for rid,title,author,credit,gid,s,e,inc,verse in R:
    L = (SRC/f"{gid}.txt").read_text(encoding="utf-8-sig").splitlines()
    a = next(i for i,l in enumerate(L) if re.search(s,l) and (i>300 or gid in (11231,1952,6340)))
    b = next(i for i in range(a+2,len(L)) if re.search(e,L[i]))
    body = L[a:b+(1 if inc else 0)]
    if s.endswith("$") or s.isupper() or "MAN NEED" in s or "_My" in s or "HUSKER" in s or "SHORT" in s or "WIFE" in s or "POSTM" in s: 
        if rid!="dickinson-madness": body = body[1:]
    text = "\n".join(l.rstrip() for l in body)
    text = re.sub(r"\[Illustration[^\]]*\]","",text); text = re.sub(r"\[(Footnote )?\d+[^\]]*\]","",text); text = re.sub(r"\s*--\[[^\]]*\]--"," ",text)
    text = re.sub(r"\s*\[Pg \d+\]\s*"," ",text)
    if verse: paras = [ "\n".join(x.strip() for x in p.splitlines() if x.strip()) for p in re.split(r"\n\s*\n",text)]
    else: paras = [ " ".join(p.split()) for p in re.split(r"\n\s*\n",text)]
    paras = [p.replace("_","").replace("--","—") for p in paras if p.strip() and not re.fullmatch(r"[\*\s]+",p)]
    if rid=="keats-letter": paras[0]="…"+paras[0].split("Christmas pantomime. ",1)[1]
    n = sum(len(p.split()) for p in paras)
    d = dict(id=rid,title=title,author=author,credit=credit,source=f"https://www.gutenberg.org/ebooks/{gid}",verse=verse,words=n,paras=paras)
    (OUT/f"{rid}.json").write_text(json.dumps(d,ensure_ascii=False,indent=0),encoding="utf-8")
    print(rid,n,"|",paras[0][:70].replace("\n","/"),"|",paras[-1][-80:].replace("\n","/"))
