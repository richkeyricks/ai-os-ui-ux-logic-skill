type KeadaanJendela = "tertutup" | "aktif" | "terbuka" | "diperkecil";

export function klikDock(keadaan: KeadaanJendela): KeadaanJendela {
  // Klik kedua memfokuskan, tidak pernah menggandakan jendela.
  if (keadaan === "tertutup") return "aktif";
  if (keadaan === "terbuka" || keadaan === "diperkecil") return "aktif";
  return "diperkecil";
}
