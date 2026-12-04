"""
Cut a subject out of a photo, for the homepage hero's animated layers (src/components/home/Hero.astro).

    python tools/cutout.py IMAGE OUT.png x1,y1 x2,y2 x3,y3 ...

The points trace the subject's outline in the photo's pixel coordinates (draw a grid over the photo to read
them). OpenCV's GrabCut then refines the edge. Writes OUT.png (the subject on transparency, cropped to its
bounding box), OUT.png.mask.png and OUT.png.preview.jpg (on magenta, to check the edge), and prints the
bounding box. Use the box to position the layer in CSS as percentages of the photo:
left = x / width, top = y / height, width = box width / width.
Needs: pip install opencv-python numpy. Delete the .mask and .preview files before committing.
"""
import sys, cv2, numpy as np
im=cv2.imread(sys.argv[1]); h,w=im.shape[:2]
P=np.array([tuple(map(int,p.split(','))) for p in sys.argv[3:]],np.int32)
inside=np.zeros((h,w),np.uint8); cv2.fillPoly(inside,[P],255)
mask=np.full((h,w),cv2.GC_BGD,np.uint8)
mask[cv2.dilate(inside,np.ones((9,9),np.uint8))>0]=cv2.GC_PR_BGD
mask[inside>0]=cv2.GC_PR_FGD
mask[cv2.erode(inside,np.ones((21,21),np.uint8))>0]=cv2.GC_FGD
bg=np.zeros((1,65)); fg=np.zeros((1,65))
cv2.grabCut(im,mask,None,bg,fg,6,cv2.GC_INIT_WITH_MASK)
m=np.where((mask==1)|(mask==3),255,0).astype('uint8')
m=cv2.bitwise_and(m,cv2.dilate(inside,np.ones((5,5),np.uint8)))
n,lab,stats,_=cv2.connectedComponentsWithStats(m); k=1+np.argmax(stats[1:,cv2.CC_STAT_AREA]); m=np.where(lab==k,255,0).astype('uint8')
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
a=cv2.GaussianBlur(m,(3,3),0)
x,y,bw,bh=cv2.boundingRect(m)
rgba=cv2.cvtColor(im,cv2.COLOR_BGR2BGRA); rgba[:,:,3]=a
cv2.imwrite(sys.argv[2],rgba[y:y+bh,x:x+bw])
cv2.imwrite(sys.argv[2]+'.mask.png',m)
c=rgba[y:y+bh,x:x+bw].astype(float); al=c[:,:,3:4]/255; bgc=np.zeros_like(c[:,:,:3]); bgc[:]=(200,0,200)
cv2.imwrite(sys.argv[2]+'.preview.jpg',(c[:,:,:3]*al+bgc*(1-al)).astype('uint8'))
print(f'bbox {x} {y} {bw} {bh}  image {w}x{h}')
