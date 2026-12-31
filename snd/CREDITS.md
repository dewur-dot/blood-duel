# 소리 출처 (모두 CC0, 출처를 밝히지 않아도 되지만 고마워서 적는다)

게임 소리는 아래 녹음을 겹치고 다듬어 만들었다(`make-sound.py`). `core.bin`은 화면·탄생, `battle.bin`은 결투.

- Kenney: Impact Sounds, RPG Audio
- Versilian Studios: VCSL, VSCO 2 Community Edition (모루, 징, 팀파니, 디저리두, 큰북, 호른, 튜바)
- SFX Kit by Wyzowl (`@fastmotion/sfx`): 천둥, 충격, 상승음
- freesound.org CC0: itmightgetloud(경기장 함성), CHallSmith, noah0189, ShangusBurger(관중 탄식), craigsmith, starninjas(관중), kresiek-the-furry(비), Kinoton(발차기 586841, 휘두름 427979, 바람 558840), MrFossy(맞는 소리), BaggoNotes(기합 718967), FuzzyTuesday(신음 730386), kooust(쓰러짐 455536), kyles(막기 637252), Fission9(먼 천둥 581125), dhallcomposer(바람 697217), WelvynZPorterSamples(전투 함성 621336), florianreichelt(돌격 563011), courter(칼 부딪힘 658736), visionear(모닥불 501417)

묶음 형식: `[uint32 LE 목차 길이][목차 JSON][mp3들]`, 목차는 `[이름, 시작, 길이, 되풀이 초?]`.
