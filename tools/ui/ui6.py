from ui1 import *
run({'frame':'UIX.panel(720,true)'}); Image.open(OUT+'frame.png').convert('RGBA').resize((480,480),Image.LANCZOS).save('/home/claude/blood-duel/img/ui/frame.webp',quality=84)
