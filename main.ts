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
// REVISI v2 (final sebelumnya, 137 karakter):
//   "New pizza topping: anchovies marinated in energy drink — the fish
//   gave up, the caffeine didn't, and your stomach just filed for overtime."
//   Perbaikan dari v1: ganti topping dengan kombinasi yang benar-benar
//   tidak masuk akal — anchovy direndam energy drink — lalu tutup dengan
//   belokan tiga ketukan: ikannya menyerah, kafeinnya tidak, dan perut
//   yang menanggung akibatnya.
//
// REVISI v3 (final sekarang):
//   Cacat pada v2: ketukan tengah "the caffeine didn't" adalah NEGASI —
//   ia hanya bilang apa yang TIDAK dilakukan kafein, dan meminjam kata
//   kerja "gave up" dari klausa sebelumnya. Negasi adalah ketukan pukul
//   yang paling lemah: pembaca yang harus mengisi kekosongan, dan
//   kafein (benda mati) "tidak menyerah" tidak memberi citra apa pun.
//   Tambahan: kata "just" sebelum "filed" adalah penahan (hedge) yang
//   melembutkan punchline terakhir.
//   Perbaikan: beri kafein kata kerja AFIRMATIF dalam register kerja
//   yang sama dengan punchline — "clocked in" — dan buang "just".
//   Sekarang ketiga ketukan membentuk satu metafora kerja yang utuh:
//   ikan berhenti kerja (gave up), kafein MASUK kerja (clocked in),
//   perut lembur (filed for overtime). Ketukan tengah tidak lagi
//   menggemakan ketukan pertama; ia membangun punchline secara aktif,
//   dan ritme tiga kata kerja kerja (gave up / clocked in / filed)
//   mendaratkan baris terakhir lebih keras.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "New pizza topping: anchovies marinated in energy drink — the fish gave up, the caffeine clocked in, and your stomach filed for overtime.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`characters: ${ENTRY.length}`);
