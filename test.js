import { masodfokucucc } from "./fugvenyek.js";

export function test() {
  const tesztEsetek = [
    {
      a: 1,
      b: 1,
      c: 1,
      vart: { x1: "Nincs valós megoldás", x2: "Nincs valós megoldás" },
      szoveg: "gatya",
    },
    {
      a: 100,
      b: 20,
      c: 50,
      vart: { x1: "Nincs valós megoldás", x2: "Nincs valós megoldás" },
      szoveg: "gatya",
    },
    {
      a: 1,
      b: 4,
      c: 4,
      vart: { x1: -2, x2: -2 },
      szoveg: "mukoniekéne",
    },
    {
      a: 0,
      b: 4,
      c: 4,
      vart: { x1: "Nincs valós megoldás", x2: "Nincs valós megoldás" },
      szoveg: "a=0",
    },
    {
      a: 1,
      b: 0,
      c: 4,
      vart: { x1: "Nincs valós megoldás", x2: "Nincs valós megoldás" },
      szoveg: "b=0",
    },
    {
      a: 0,
      b: 0,
      c: 0,
      vart: { x1: "Nincs valós megoldás", x2: "Nincs valós megoldás" },
      szoveg: "a,b,c=0",
    },
  ];

  tesztEsetek.forEach((element) => {
    let kapott = masodfokucucc(element.a,element.b,element.c);
    console.assert(
      kapott.x1 == element.vart.x1 && kapott.x2 == element.vart.x2,
      element.szoveg,
    );
  });
}
