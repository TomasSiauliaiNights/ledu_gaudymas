# 🍦 Ledų Bokštas

<!-- =================================================================
     AUTORIAUS PASTABOS (vaikai jų nemato):

     • Pagalbinės funkcijos (ragelio piešimas, kamuoliukai) yra
       PASLĖPTOS plėtinyje „ledai". Tutorial jas mato kaip TIKRUS
       blokus, todėl jos NEBEpilksta ir atsiranda įrankių dėžėje
       kategorijoje „Ledai" lietuviškai.

     • Bendri kintamieji (seka, spalvos, kiekReikia, kelinta,
       zaidejas) ir Rodiklio rūšis paruošti @template — taip jokie
       blokai užuominose netampa pilki.

     • Apačioje, ```package, įrašyk SAVO plėtinio adresą
       (žr. README, kaip jį paskelbti GitHub'e).
     ================================================================= -->

### @explicitHints true

### @template
```template
namespace SpriteKind {
    export const Rodiklis = SpriteKind.create()
}
let seka: number[] = []
let spalvos = [3, 5, 8, 7]
let kiekReikia = 4
let kelinta = 0
let zaidejas: Sprite = null
```

## Įžanga @showdialog

Sveikas! 🍦 Sukursime ledų gaudymo žaidimą.

Tu valdysi **ledų ragelį** ir gaudysi krentančius kamuoliukus **tinkama tvarka**, kad pastatytum aukščiausią bokštą.

Spausk **Toliau**!

## {2. Nupiešk ledų ragelį}

**Pradėkime nuo veikėjo — ledų ragelio.**

---

- :paper plane: `||loops(noclick):pradžioje||` viduje iš `||variables:Kintamieji||` paimk `||variables:nustatyk [zaidejas] į||`, o iš `||sprites:Veikėjai||` — `||sprites:sukurk veikėją [ ] rūšis [Player]||`.


- :ice cream: Į paveikslėlio vietą iš kategorijos `||ledai:Ledai||` įstatyk `||ledai:bokštas iš sekos [seka] su [0] kamuoliukų||`.


- :mouse pointer: Pridėk `||sprites:nustatyk [zaidejas] [apačią] į [118]||`, `||sprites:nustatyk [zaidejas] [x] į [80]||`, `||scene:nustatyk fono spalvą||` ir `||info:nustatyk taškus [0]||`.

---

~hint Kas yra „bokštas iš sekos"? 💡

---

Tai paruoštas blokas iš plėtinio „Ledai". Jis nupiešia tavo ragelį. Skaičius gale – kiek kamuoliukų jau pagauta. Pradžioje **0**, todėl matome tuščią ragelį.

hint~

```blocks
zaidejas = sprites.create(ledai.bokstas(seka, 0), SpriteKind.Player)
zaidejas.bottom = 118
zaidejas.x = 80
scene.setBackgroundColor(9)
info.setScore(0)
```

## {3. Pajudink ragelį}

**Leiskime ragelį stumdyti į kairę ir į dešinę.**

---

- :game: Iš `||controller:Valdiklis||` pridėk `||controller:judink [zaidejas] su [100] [0]||`.

---

~hint Kodėl antras skaičius 0? 🤔

---

Pirmas skaičius – greitis į šonus, antras – aukštyn/žemyn. Norime judėti **tik į šonus**, todėl antrą paliekame **0**.

hint~

```blocks
controller.moveSprite(zaidejas, 100, 0)
```

## {4. Patikrink!}

- :binoculars: Pajudink ragelį rodyklių klavišais. Jis turėtų slysti apačioje. 👍

## {5. Padaryk kamuoliuką}

**Leiskime kamuoliukams pasirodyti viršuje.**

---

- :clock: Iš `||game:Žaidimas||` pridėk `||game:kas [800] ms||`.


- :ice cream: Į vidų įdėk kamuoliuko kūrimą: spalva pasirenkama atsitiktinai iš `spalvos`, o pats kamuoliukas piešiamas su `||ledai:kamuoliukas [ ]||`. Spalvą įsimename su `||sprites:nustatyk [kamuoliukas] duomenis [spalva] į||`.

---

```blocks
game.onUpdateInterval(800, function () {
    let c = spalvos[randint(0, spalvos.length - 1)]
    let kamuoliukas = sprites.create(ledai.kamuoliukas(c), SpriteKind.Food)
    sprites.setDataNumber(kamuoliukas, "spalva", c)
    kamuoliukas.x = randint(8, 152)
    kamuoliukas.y = 0
})
```

## {6. Tegul kamuoliukai krenta}

**Kamuoliukai kabo ore. Leiskime jiems kristi!**

---

- :paper plane: Į `||game(noclick):kas [800] ms||` bloko **vidų, pabaigoje**, pridėk `||sprites:nustatyk [kamuoliukas] [vy] į [60]||` ir `||sprites:nustatyk [kamuoliukas] [sunaikinti automatiškai] [įjungta]||`.

---

~hint Kas yra „vy"? 💡

---

`vy` – greitis žemyn. **60** – malonus, neper greitas tempas. „Sunaikinti automatiškai" pašalina kamuoliukus, kai jie nukrenta žemiau ekrano.

hint~

```blocks
game.onUpdateInterval(800, function () {
    let c = spalvos[randint(0, spalvos.length - 1)]
    let kamuoliukas = sprites.create(ledai.kamuoliukas(c), SpriteKind.Food)
    sprites.setDataNumber(kamuoliukas, "spalva", c)
    kamuoliukas.x = randint(8, 152)
    kamuoliukas.y = 0
    //@highlight
    kamuoliukas.vy = 60
    //@highlight
    kamuoliukas.setFlag(SpriteFlag.AutoDestroy, true)
})
```

## {7. Pagauk kamuoliuką}

**Svarbiausia dalis! Pagaukime kamuoliuką rageliu.**

---

- :paper plane: Iš `||sprites:Veikėjai||` pridėk `||sprites:kai [Player] susiduria su [Food]||`.


- :mouse pointer: Viduje patikrink kamuoliuko spalvą: jei ji **tinka** sekai – bokštas auga ir taškas +1; jei **netinka** – kamuoliukas pradingsta.

---

~hint Ką daro šis blokas? 🍦

---

Kai ragelis paliečia kamuoliuką, tikriname jo spalvą. Jei ji sutampa su laukiama sekos spalva (`seka[kelinta]`) – ragelis perpiešiamas su didesniu bokštu (`||ledai:bokštas iš sekos||`), taškas +1, linksmas garsas. Jei ne – kamuoliukas dingsta su liūdnu garsu.

hint~

```blocks
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (ragelis, kamuoliukas) {
    let d = sprites.readDataNumber(kamuoliukas, "spalva")
    if (d == seka[kelinta]) {
        kamuoliukas.destroy()
        kelinta += 1
        ragelis.setImage(ledai.bokstas(seka, kelinta))
        ragelis.bottom = 118
        info.changeScoreBy(1)
        music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.InBackground)
    } else {
        kamuoliukas.destroy()
        music.play(music.melodyPlayable(music.wawawawaa), music.PlaybackMode.InBackground)
    }
})
```

## {8. Sukurk slaptą seką}

**Iš kur žaidimas žino, kokios spalvos teisingos? Sukurkime seką ir parodykime ją viršuje.**

---

- :list: `||loops(noclick):pradžioje||` viduje su `||loops:kartok [4] kartus||` pripildyk `seka` atsitiktinėmis spalvomis.


- :list: Su `||loops:kiekvienam [k] iš [seka]||` viršuje sudėliok spalvotus rodiklius, kad žaidėjas matytų tvarką.


- :clock: Pridėk `||info:pradėk atskaitą [40] s||`.

---

~hint Kas yra „Rodiklis"? 💡

---

`Rodiklis` – mažas vaiduokliškas kamuoliukas (jis su niekuo nesusiduria), padėtas viršuje. Rodikliai parodo, **kokia tvarka** reikia gaudyti spalvas.

hint~

```blocks
for (let i = 0; i < kiekReikia; i++) {
    seka.push(spalvos[randint(0, spalvos.length - 1)])
}
for (let k = 0; k <= seka.length - 1; k++) {
    let r = sprites.create(ledai.kamuoliukas(seka[k]), SpriteKind.Rodiklis)
    r.setFlag(SpriteFlag.Ghost, true)
    r.setPosition(18 + k * 12, 10)
}
info.startCountdown(40)
```

## {9. Laimėk žaidimą}

**Kai surinksi visą seką — laimi!**

---

- :star: Iš `||info:Informacija||` pridėk `||info:kai taškai [kiekReikia]||` ir viduje parodyk pergalės pranešimą bei užbaik žaidimą.

---

~hint Kaip tai veikia? 🏆

---

Už kiekvieną teisingą kamuoliuką gauni +1 tašką. Kai taškų skaičius pasiekia `kiekReikia` (4), žaidimas sustoja su pergale!

hint~

```blocks
info.onScore(kiekReikia, function () {
    game.splash("ŠAUNU! LEDAI GATAVI!")
    game.over(true)
})
```

## {Pabaiga}

**🥳 Puiku! Žaidimas baigtas! 🥳**

Gaudyk kamuoliukus tinkama tvarka, pastatyk bokštą ir surink visą seką, kol nepasibaigė laikas!

Spausk **Atlikta** ir pasidalink su draugais. 🍦

<!-- ĮRAŠYK ČIA SAVO PLĖTINIO ADRESĄ -->
```package
ledai=github:TAVO-VARDAS/ledai#v0.0.1
```
