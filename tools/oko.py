"""Składa pliki rozpoznawania dań ze zdjęcia (vendor/oko) z modelu TinyCLIP ViT-39M/16 uczonego na YFCC15M (Microsoft, MIT).
python3 tools/oko.py KATALOG   (w nim model.onnx i tokenizer.json z onnx-community/TinyCLIP-ViT-39M-16-Text-19M-YFCC15M-ONNX)
Zapisuje oko.onnx (sama część od obrazu, wagi po 4 bity) i dania.bin (opisy z tools/oko-dania.txt jako wektory int8 po 512), a listę nazw do core/oko-dania.js.
Z parametrem „dania” tylko dania.bin i listę. Potrzebuje: onnx, onnxruntime, onnx_ir, tokenizers<1, numpy."""
import sys,json,pathlib
import numpy as np,onnxruntime as ort
from tokenizers import Tokenizer
K=pathlib.Path(sys.argv[1]);R=pathlib.Path(__file__).resolve().parent.parent;V=R/'vendor/oko';V.mkdir(exist_ok=True)
L=[l.split('|') for l in (R/'tools/oko-dania.txt').read_text('utf8').strip().split('\n')]
s=ort.InferenceSession(str(K/'model.onnx'));tk=Tokenizer.from_file(str(K/'tokenizer.json'));KON=49407;puste=np.zeros((1,3,224,224),np.float32)
n=lambda x:x/np.linalg.norm(x)
def opis(t):
    i=tk.encode(t).ids;i=i[:i.index(KON)+1];a=np.full((1,77),KON,np.int64);a[0,:len(i)]=i
    return n(s.run(['text_embeds'],{'input_ids':a,'attention_mask':(np.arange(77)[None]<len(i)).astype(np.int64),'pixel_values':puste})[0][0])
W=('a photo of %s, a type of food.','a plate of %s','%s');nazwy=[];E=[]
for nazwa,opisy in L: # rzeczy, które nie są jedzeniem (z minusem), mają po wektorze na każdy opis, dania jeden wspólny
    if nazwa[0]=='-':
        for o in opisy.split(';'):nazwy.append(nazwa);E.append(opis(o))
    else:nazwy.append(nazwa);E.append(n(np.mean([opis(w%o) for o in opisy.split(';') for w in W],0)))
E=np.stack(E);q=np.round(E/np.abs(E).max(1,keepdims=True)*127).astype(np.int8);(V/'dania.bin').write_bytes(q.tobytes())
(R/'core/oko-dania.js').write_text('// Kolejność taka jak wektory w vendor/oko/dania.bin. Nie zmieniać ręcznie: robi to tools/oko.py z tools/oko-dania.txt\nexport const DANIA='+json.dumps(nazwy,ensure_ascii=False,separators=(',',':'))+';\n','utf8')
if len(sys.argv)<3:
    import onnx
    from onnx.utils import extract_model
    from onnxruntime.quantization.matmul_nbits_quantizer import MatMulNBitsQuantizer
    extract_model(str(K/'model.onnx'),str(K/'obraz.onnx'),['pixel_values'],['image_embeds'],check_model=False)
    z=MatMulNBitsQuantizer(onnx.load(str(K/'obraz.onnx')),block_size=32,is_symmetric=False,accuracy_level=4);z.process();z.model.save_model_to_file(str(V/'oko.onnx'))
print(len(nazwy),'opisów',{f.name:f.stat().st_size for f in V.iterdir()})
