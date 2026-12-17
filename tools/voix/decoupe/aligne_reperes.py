# Aligne un mp3 (texte avec repères « Top. » autour des phrases courtes) sur sa liste de phrases.
import numpy as np, scipy.io.wavfile as W, scipy.signal as sg, sys, json, re, subprocess
wav, silf, txtf, tplwav, tpl_a, tpl_b = sys.argv[1:7]
def load(w): sr,x=W.read(w); return sr,x.astype(float)
sr,x=load(wav); T=len(x)/sr
v=[float(l.split()[1]) for l in open(silf)]; S=list(zip(v[0::2],v[1::2]))
C=[]; prev=0.0
for s,e in S:
    if s-prev>0.06: C.append((prev,s))
    prev=e
if T-prev>0.06: C.append((prev,T))
def feat(xx,a,b):
    seg=xx[int(a*sr):int(b*sr)]
    f,t,Z=sg.stft(seg,sr,nperseg=400,noverlap=240); P=np.abs(Z)**2
    mel=np.linspace(0,P.shape[0]-1,41).astype(int)
    M=np.log(np.array([P[mel[i]:mel[i+1]+1].sum(0) for i in range(40)])+1e-6); M=M-M.mean(1,keepdims=True); return M.T
def dtw(A,B):
    n,m=len(A),len(B); D=np.full((n+1,m+1),np.inf); D[0,0]=0
    Cc=np.linalg.norm(A[:,None,:]-B[None,:,:],axis=2)
    for i in range(1,n+1):
        for j in range(1,m+1): D[i,j]=Cc[i-1,j-1]+min(D[i-1,j],D[i,j-1],D[i-1,j-1])
    return D[n,m]/(n+m)
_,xt=load(tplwav); tpl=feat(xt,float(tpl_a),float(tpl_b))
top=[dtw(tpl,feat(x,a,b)) if b-a<0.9 else 99 for a,b in C]
toks=[l.strip() for l in open(txtf).read().split('\n\n') if l.strip()]
def expd(t):
    c=len(t); p=len(re.findall(r'[.?!:,;]\s+\S',t)); return 0.2+0.05*c+0.3*p
INF=1e18; N=len(toks); M=len(C)
dp=np.full((N+1,M+1),INF); bk={}
dp[0,0]=0
for i in range(1,N+1):
    t=toks[i-1]
    for j in range(0,M+1):
        if t=='Top.':
            # repère dit (1 morceau) ou sauté (pénalité)
            if j>=1 and dp[i-1,j-1]<INF:
                c=dp[i-1,j-1]+(top[j-1]-4)*1.0
                if c<dp[i,j]: dp[i,j]=c; bk[i,j]=(j-1)
            c=dp[i-1,j]+6.0
            if c<dp[i,j]: dp[i,j]=c; bk[i,j]=j
        else:
            e=expd(t)
            for k in range(max(0,j-12),j):
                if dp[i-1,k]>=INF: continue
                d=C[j-1][1]-C[k][0]
                tp=sum(1 for q in range(k,j) if top[q]<7)
                c=dp[i-1,k]+((d-e)/(0.25+0.12*e))**2+8*tp
                if c<dp[i,j]: dp[i,j]=c; bk[i,j]=k
skipped=[]
segs=[]; j=M
for i in range(N,0,-1):
    k=bk[(i,j)]
    if toks[i-1]!='Top.': segs.append((toks[i-1],k,j))
    elif k==j: skipped.append(i-1)
    j=k
segs=segs[::-1]
out=[]
for t,k,j in segs:
    d=C[j-1][1]-C[k][0]; e=expd(t)
    out.append({'t':t,'s':C[k][0],'e':C[j-1][1],'d':round(d,2),'exp':round(e,2),'sus':abs(d-e)>max(0.6,0.35*e)})
json.dump(out,open('seg.json','w'),ensure_ascii=False)
print('morceaux',M,'repères vus',sum(1 for s in top if s<7),'repères écrits',toks.count('Top.'),'coût',round(dp[N,M],1))
for o in out:
    if o['sus']: print('SUSPECT',o['d'],o['exp'],o['t'][:60])
for i in sorted(skipped):
    prev=[t for t in toks[:i] if t!='Top.'][-1:] ; nxt=[t for t in toks[i+1:] if t!='Top.'][:1]
    print('REPÈRE NON TROUVÉ entre', repr(prev[0][-35:] if prev else ''), 'et', repr(nxt[0][:35] if nxt else ''))
