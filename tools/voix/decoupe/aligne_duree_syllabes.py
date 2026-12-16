import sys, re, json, numpy as np
sys.path.insert(0,'/tmp'); from syl import peaks, syl
sil_file, txt_file, total, wav = sys.argv[1], sys.argv[2], float(sys.argv[3]), sys.argv[4]
W_SYL=float(sys.argv[5]) if len(sys.argv)>5 else 1.0
v=[float(l.split()[1]) for l in open(sil_file)]
S=list(zip(v[0::2],v[1::2]))
lines=[l.strip() for l in open(txt_file).read().split('\n\n') if l.strip()]
N=len(lines); P=peaks(wav)
start0 = S[0][1] if S and S[0][0]<0.05 else 0.0
end0 = S[-1][0] if S and S[-1][1]>total-0.05 else total
cands=[(s,e) for s,e in S if s>start0+0.05 and e<end0-0.05]
def cnt(a,b): return int(np.searchsorted(P,b)-np.searchsorted(P,a))
F=[(len(re.sub(r'\s+',' ',t)), len(re.findall(r'[.?!:,;]\s+\S',t)), syl(t)) for t in lines]
def run(a,r,pp,rs):
    exp=[a+c*r+p*pp for c,p,_ in F]
    M=len(cands); INF=1e18
    def sc(i,t0,t1):
        d=t1-t0; e=exp[i]; k=cnt(t0,t1); ks=rs*F[i][2]
        return ((d-e)/(0.25+0.12*e))**2 + W_SYL*((k-ks)/(1.0+0.2*ks))**2
    dp=[[INF]*M for _ in range(N)]; bk=[[-1]*M for _ in range(N)]
    for j in range(M): dp[0][j]=sc(0,start0,cands[j][0])-3*(cands[j][1]-cands[j][0])
    for i in range(1,N-1):
        for j in range(i,M):
            best=INF;bj=-1
            for k in range(max(0,j-14),j):
                if dp[i-1][k]>=INF: continue
                c=dp[i-1][k]+sc(i,cands[k][1],cands[j][0])
                if c<best: best=c;bj=k
            if bj>=0: dp[i][j]=best-3*(cands[j][1]-cands[j][0]); bk[i][j]=bj
    best=INF;bj=-1
    for j in range(M):
        if dp[N-2][j]<INF:
            c=dp[N-2][j]+sc(N-1,cands[j][1],end0)
            if c<best: best=c;bj=j
    cuts=[];j=bj
    for i in range(N-2,-1,-1): cuts.append(j); j=bk[i][j]
    cuts=cuts[::-1]; segs=[]; t0=start0
    for j in cuts: segs.append((t0,cands[j][0])); t0=cands[j][1]
    segs.append((t0,end0)); return segs,exp,best
a,r,pp,rs=0.25,0.05,0.3,0.9
for it in range(4):
    segs,exp,cost=run(a,r,pp,rs)
    X=np.array([[1,c,p] for c,p,_ in F]); y=np.array([e-s for s,e in segs])
    a,r,pp=[max(0.05,x) for x in np.linalg.lstsq(X,y,rcond=None)[0]]
    rs=sum(cnt(s,e) for s,e in segs)/sum(f[2] for f in F)
    print('iter',it,round(cost,1),round(a,2),round(r,3),round(pp,2),round(rs,2),file=sys.stderr)
out=[]
for k,(t,(s,e)) in enumerate(zip(lines,segs)):
    out.append({'n':k+1,'s':round(s,3),'e':round(e,3),'d':round(e-s,2),'exp':round(exp[k],2),'sd':cnt(s,e),'sx':round(rs*F[k][2],1),'t':t})
json.dump(out,open('align.json','w'),ensure_ascii=False,indent=0)
for o in out:
    if abs(o['d']-o['exp'])>max(0.6,0.35*o['exp']) or abs(o['sd']-o['sx'])>max(2.5,0.35*o['sx']): print('SUSPECT',o['n'],o['d'],o['exp'],o['sd'],o['sx'],o['t'][:55],file=sys.stderr)
