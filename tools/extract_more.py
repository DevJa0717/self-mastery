"""Builds the Jewish, Islamic and Asian readings from Project Gutenberg files. Same usage as extract_readings.py."""
import re, json, sys, pathlib
SRC = pathlib.Path(sys.argv[1]); OUT = pathlib.Path(__file__).parent.parent/"content/readings"
def lines(g): return (SRC/f"{g}.txt").read_text(encoding="utf-8-sig").splitlines()
def find(L,rx,start=0): return next(i for i in range(start,len(L)) if re.search(rx,L[i]))
def paras(L,verse=False):
    t="\n".join(L); ps=[p for p in re.split(r"\n\s*\n",t) if p.strip()]
    return ["\n".join(x.strip() for x in p.splitlines()) for p in ps] if verse else [" ".join(p.split()) for p in ps]
def clean(p):
    p=re.sub(r"\s*\((\d+[a-z]?)\)","",p); p=re.sub(r"\[\d+\]","",p); return p.replace("_","").replace("--","—").strip()
def save(rid,title,author,credit,g,ps,verse=False):
    ps=[clean(p) for p in ps]; n=sum(len(p.split()) for p in ps)
    json.dump(dict(id=rid,title=title,author=author,credit=credit,source=f"https://www.gutenberg.org/ebooks/{g}",verse=verse,words=n,paras=ps),open(OUT/f"{rid}.json","w"),ensure_ascii=False,indent=0)
    print(rid,n,"|",ps[0][:80].replace("\n","/"),"|",ps[-1][-80:].replace("\n","/"))
# Avot 1-2: keep the sayings, drop the indented notes
L=lines(8547); a=find(L,r"^CHAPTER I$"); b=find(L,r"^CHAPTER III$",a)
body=[l for l in L[a+1:b] if not l.startswith("      ")]
ps=[p for p in paras(body) if re.match(r"\d+\. ",p) or p.startswith("CHAPTER")]
save("avot","Pirke Avot, chapters 1 and 2","The Mishnah, compiled about 200 CE","Translated by Joseph Gorfinkle; his notes are left out",8547,ps)
L=lines(14368); a=find(L,r"^Rabbi Abba, in the name of Shemuel"); b=find(L,r"^_Eiruvin_",a)
save("eruvin","Both these and those","Babylonian Talmud, Eruvin 13b","From Hebraic Literature (1901)",14368,paras(L[a:b]))
L=lines(58977); a=find(L,r"^I then set myself earnestly"); b=find(L,r"^THE DIFFERENT KINDS OF SEEKERS",a); a=find(L,r"^Struck with the contradictions")
save("ghazali-doubt","Two months of doubt","Al-Ghazali, about 1108","From the Deliverance from Error, translated by Claud Field",58977,[p for p in paras(L[a:b]) if not p.isupper()])
L=lines(59709)
def noc(ls): return [l for l in ls if not re.match(r"^ \S",l)]
a=find(L,r"^Prince Hui's cook was"); b=find(L,r"^ Meaning that which informs",a)
c=find(L,r"^Once upon a time, I, Chuang"); d=find(L,r"^ Showing how one may appear",c)
e=find(L,r'^"A keeper of monkeys'); f=find(L,r'^"Wherefore the true Sage',e)
save("zhuangzi","The cook, the monkeys and the butterfly","Zhuangzi, 4th to 3rd century BCE","Translated by Herbert Giles; his comments are left out",59709,["THE COOK"]+paras(noc(L[a:b]))+["THREE IN THE MORNING"]+paras(noc(L[e:f]))+["THE BUTTERFLY"]+paras(noc(L[c:d])))
L=lines(216); ps=[]; end=find(L,r"^\*\*\* END")
starts=[(i,int(m.group(1)),bool(re.match(r"^(?:Ch\. )?\d+\. 1\.",l)) or not L[i-2].strip()) for i,l in enumerate(L) if i>50 and (m:=re.match(r"^(?:Ch\. )?(\d+)\.(?:\s|$)",l))]
chap={}; want=1
for i,n,big in starts:
    if n==want and big: chap[n]=i; want+=1
for n in (1,2,8,9,11,22,33,44,76,78,81):
    a=chap[n]; b=chap.get(n+1,end)
    q=paras(L[a:b],True); q=[x for x in q if not x.startswith("PART")]; ps+= [f"CHAPTER {n}"]+[re.sub(rf"^(Ch\. )?{n}\. ","",q[0])]+q[1:]
save("laozi","Eleven chapters of the Daodejing","Attributed to Laozi, 4th to 3rd century BCE","Translated by James Legge; his bracketed additions are his own",216,ps,True)
L=lines(2017); ps=[]
for r in ("I. The Twin","III. Thought","XII. Self"):
    a=find(L,rf"^Chapter {re.escape(r)}"); b=find(L,r"^(Chapter |\*\*\* END)",a+1); ps+=paras(L[a:b])
save("dhammapada","Dhammapada: thought and self","Early Buddhist verses","Translated by F. Max Müller. Chapters 1, 3 and 12",2017,ps)
L=lines(42290); ps=[]
for t,e in (("GOLDEN BELLS","REMEMBERING GOLDEN"),("REMEMBERING GOLDEN BELLS",None),("MADLY SINGING IN THE MOUNTAINS",None)):
    a=find(L,rf"^{t}$",3700); b=next(i for i in range(a+3,len(L)) if re.match(r"^[A-Z][^a-z]{5,}$",L[i])); ps+=[x for x in paras(L[a:b],True) if not re.match(r"^\[",x)]
save("bai-juyi","Three poems","Bai Juyi (Po Chü-i), 9th century","Translated by Arthur Waley, 1918",42290,ps,True)
L=lines(74883); a=find(L,r"^\s+I$",1200); b=find(L,r"^\s+II$",a)
save("hafiz","Arise, oh Cup-bearer","Hafiz of Shiraz, 14th century","Translated by Gertrude Bell, 1897",74883,paras(L[a+1:b],True),True)
L=lines(61724); a=find(L,r"PROEM\. The Reed-Flute"); b=a+52
ls=[re.sub(r"\s{4,}\d+$","",l) for l in L[a+1:b]]
save("rumi-reed","The reed flute","Rumi, 13th century","Opening of the Masnavi, translated by James Redhouse, 1881",61724,paras(ls,True),True)
