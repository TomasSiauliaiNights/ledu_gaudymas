# Ledai – MakeCode Arcade plėtinys

Pagalbiniai blokai ledų gaudymo žaidimui. Paslepia ragelio piešimą ir
kamuoliukų kūrimą už dviejų lietuviškų blokų.

## Blokai

- **kamuoliukas [spalva]** – grąžina vieno kamuoliuko paveikslėlį pasirinkta spalva.
- **bokštas iš sekos [seka] su [kiek] kamuoliukų** – grąžina ragelio + bokšto paveikslėlį.

## Kaip paskelbti GitHub'e (kad tutorial galėtų jį naudoti)

Lengviausias būdas – per patį MakeCode, jis viską sutvarko automatiškai:

1. Atidaryk https://arcade.makecode.com → **New Project**.
2. Viršuje perjunk į **JavaScript**.
3. Explorer skydelyje sukurk failą `custom.ts` ir įklijuok šio plėtinio `custom.ts` turinį.
4. Apačioje spausk **GitHub** mygtuką → prisijunk prie GitHub → **Create GitHub repository…** → pavadink, pvz., `ledai`.
5. MakeCode sukurs repozitoriją su teisingais `pxt.json` ir kitais failais.

Tavo plėtinio adresas bus: `github:TAVO-VARDAS/ledai`

## Įjungimas tutorial'e

Tutorial faile, apačioje, pakeisk eilutę:

```
ledai=github:TAVO-VARDAS/ledai#v0.0.1
```

`TAVO-VARDAS` – tavo GitHub naudotojo vardas.
