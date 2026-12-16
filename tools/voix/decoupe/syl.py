import numpy as np, scipy.io.wavfile as W, scipy.signal as sg, re, sys, json
def peaks(wav):
    sr,x=W.read(wav); x=x.astype(float)
    hop=int(sr*0.01); n=len(x)//hop
    e=np.sqrt(np.array([np.mean(x[i*hop:(i+1)*hop]**2) for i in range(n)])+1e-9)
    e=20*np.log10(e/ e.max())
    e=sg.savgol_filter(e,7,2)
    p,_=sg.find_peaks(e,prominence=4,distance=8,height=-38)
    return p*0.01
def syl(t):
    t=t.lower()
    t=re.sub(r"\b(\w+?)(es|e|ent)\b",lambda m:m.group(1) if len(m.group(1))>1 and m.group(2)!='ent' or m.group(1) in('qu',) else m.group(0),t)
    return max(1,len(re.findall(r"[aeiouyàâéèêëîïôûùœ]+",t)))
if __name__=='__main__':
    P=peaks(sys.argv[1]); A=json.load(open(sys.argv[2]))
    tot_d=tot_e=0
    for o in A:
        k=int(((P>=o['s'])&(P<o['e'])).sum()); x=syl(o['t']); o['sd']=k; o['sx']=x
    r=sum(o['sd'] for o in A)/sum(o['sx'] for o in A)
    print('ratio',round(r,2))
    for o in A:
        if abs(o['sd']-r*o['sx'])>max(2,0.3*r*o['sx']): print(o['n'],o['sd'],round(r*o['sx'],1),o['t'][:60])
