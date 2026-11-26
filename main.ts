// makefun-worst-pizza-topping — The Worst Pizza Topping
// Slug: u-motasimfuad-the-worst-pizza-topping-062c6893
//
// DRAF v1 (DITOLAK):
//   "Our new pizza topping is cold leftover spaghetti — because nothing says
//   dinner like yesterday's dinner on today's dinner."
//   (113 karakter)
//   Analisis cacat: leluconnya hanya pengulangan kata "dinner" — tidak ada
//   belokan mengejutkan, hanya gema. "Leftover spaghetti" juga topping yang
//   nyaris masuk akal, bukan sungguh mengerikan, jadi juri tidak merasakan
//   topping yang benar-benar buruk. Tidak ada citra konkret yang bisa
//   dibayangkan selain "dingin", dan nada akhirnya datar: baris ini
//   menjelaskan leluconnya sendiri alih-alih mendaratkannya.
//
// REVISI FINAL:
//   Cacat pada draf v1: topping terlalu jinak dan punchline berupa tautologi.
//   Perbaikan: ganti topping dengan kombinasi yang benar-benar tidak masuk
//   akal — anchovy direndam energy drink — lalu tutup dengan belokan tiga
//   ketukan: ikannya menyerah, kafeinnya tidak, dan perut yang menanggung
//   akibatnya. Setiap klausa menaikkan taruhan, dan klausa terakhir ("filed
//   for overtime") memberi perut itu suara, sehingga barisnya terdengar
//   seperti pitch penjual yang bangga pada bencana yang ia jual.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "New pizza topping: anchovies marinated in energy drink — the fish gave up, the caffeine didn't, and your stomach just filed for overtime.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`characters: ${ENTRY.length}`);
