// ===================================================================
//  LEDŲ ŽAIDIMO PLĖTINYS  (custom.ts)
//
//  Čia paslėpta visa „sunki" logika: ragelio paveikslėlis ir
//  kamuoliukų / bokšto piešimas. Vaikai šio kodo nemato — jie tik
//  vilks gražius lietuviškus blokus iš kategorijos „Ledai".
// ===================================================================

//% color="#ff8fd0" weight=100 icon="\uf810" block="Ledai"
namespace ledai {

    // --- Paslėptas ragelio paveikslėlis (vaikai jo nemato) ---
    const raglioImg = img`
        . . . . . . f f f f . . . . . .
        . . . . f f f 2 2 f f f . . . .
        . . . f f f 2 2 2 2 f f f . . .
        . . f f f e e e e e e f f f . .
        . . f f e 2 2 2 2 2 2 e e f . .
        . . f e 2 f f f f f f 2 e f . .
        . . f f f f e e e e f f f f . .
        . f f e f b f 4 4 f b f e f f .
        . f e e 4 1 f d d f 1 4 e e f .
        . . f e e d d d d d d e e f . .
        . . . f e e 4 4 4 4 e e f . . .
        . . e 4 f 2 2 2 2 2 2 f 4 e . .
        . . 4 d f 2 2 2 2 2 2 f d 4 . .
        . . 4 4 f 4 4 5 5 4 4 f 4 4 . .
        . . . . . f f f f f f . . . . .
        . . . . . f f . . f f . . . . .
    `

    /**
     * Nupiešia vieną pasirinktos spalvos ledų kamuoliuką.
     */
    //% block="kamuoliukas %spalva"
    //% spalva.shadow="colorindexpicker"
    //% spalva.defl=3
    //% weight=100
    export function kamuoliukas(spalva: number): Image {
        let b = img`
            . . 1 1 1 1 . .
            . 1 1 1 1 1 1 .
            1 1 1 1 1 1 1 1
            1 1 1 1 1 1 1 1
            1 1 1 1 1 1 1 1
            1 1 1 1 1 1 1 1
            . 1 1 1 1 1 1 .
            . . 1 1 1 1 . .
        `.clone()
        b.replace(1, spalva)
        return b
    }

    /**
     * Pastato ledų bokštą: ragelis apačioje ir tiek kamuoliukų,
     * kiek nurodyta, paimant spalvas iš sekos.
     */
    //% block="bokštas iš sekos %seka su %kiek kamuoliukų"
    //% weight=90
    export function bokstas(seka: number[], kiek: number): Image {
        let h = 16 + kiek * 8
        let im = image.create(16, h)
        im.drawTransparentImage(raglioImg, 0, h - 16)
        for (let j = 0; j <= kiek - 1; j++) {
            im.drawTransparentImage(kamuoliukas(seka[j]), 4, h - 16 - (j + 1) * 8)
        }
        return im
    }
}
