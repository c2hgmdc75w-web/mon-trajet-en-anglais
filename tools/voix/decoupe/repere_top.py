import numpy as np, scipy.io.wavfile as W, scipy.signal as sg, sys, json
wav, silf = sys.argv[1], sys.argv[2]
sr,x=W.read(wav); x=x.astype(float); T=len(x)/sr
v=[float(l.split()[1]) for l in open(silf)]; S=list(zip(v[0::2],v[1::2]))
# segments de parole
chunks=[]; prev=0.0
for s,e in S:
    if s-prev>0.06: chunks.append((prev,s))
    prev=e
if T-prev>0.06: chunks.append((prev,T))
def feat(a,b):
    seg=x[int(a*sr):int(b*sr)]
    f,t,Z=sg.stft(seg,sr,nperseg=400,noverlap=240)
    P=np.abs(Z)**2
    mel=np.linspace(0,P.shape[0]-1,41).astype(int)
    M=np.array([P[mel[i]:mel[i+1]+1].sum(0) for i in range(40)])
    M=np.log(M+1e-6); M=M-M.mean(1,keepdims=True)
    return M.T
def dtw(A,B):
    n,m=len(A),len(B); D=np.full((n+1,m+1),np.inf); D[0,0]=0
    C=np.linalg.norm(A[:,None,:]-B[None,:,:],axis=2)
    for i in range(1,n+1):
        for j in range(1,m+1):
            D[i,j]=C[i-1,j-1]+min(D[i-1,j],D[i,j-1],D[i-1,j-1])
    return D[n,m]/(n+m)
tpl=feat(*chunks[0])
sc=[]
for a,b in chunks:
    d=b-a
    sc.append(dtw(tpl,feat(a,b)) if d<0.9 else 99)
print('chunks',len(chunks))
for (a,b),s in zip(chunks,sc): print(f"{a:7.2f} {b-a:5.2f} {s:6.2f}")
json.dump({'chunks':chunks,'score':sc},open('top.json','w'))
