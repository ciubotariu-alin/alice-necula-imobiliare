import sharp from "sharp";

// Zonele din poză peste care stă textul, ca fracțiuni [stânga, sus, lățime, înălțime].
// Trebuie să corespundă cu așezarea textului din globals.css (secțiunea Hero).
const AREAS = {
  top: [0, 0, 1, 0.1], // meniul, sus peste poză
  wide: [0, 0.15, 0.48, 0.6], // ecran lat: text în stânga
  narrow: [0.4, 0.5, 0.45, 0.5], // ecran îngust: text în partea de jos
};

const linear = (v) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

// Luminanța peste care textul negru are contrast mai bun decât cel alb (WCAG).
const THRESHOLD = 0.179;

/** Spune, pentru fiecare zonă, dacă poza este "dark" (text alb) sau "light" (text negru). */
export async function heroTone(file) {
  const { data, info } = await sharp(file)
    .rotate()
    .flatten({ background: "#fff" })
    .toColourspace("srgb")
    .resize(120, 80, { fit: "fill" })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const tone = ([x, y, w, h]) => {
    let sum = 0;
    let n = 0;
    for (let r = Math.floor(y * info.height); r < Math.floor((y + h) * info.height); r++) {
      for (let c = Math.floor(x * info.width); c < Math.floor((x + w) * info.width); c++) {
        const i = (r * info.width + c) * info.channels;
        sum += 0.2126 * linear(data[i]) + 0.7152 * linear(data[i + 1]) + 0.0722 * linear(data[i + 2]);
        n++;
      }
    }
    return sum / n > THRESHOLD ? "light" : "dark";
  };

  return { top: tone(AREAS.top), wide: tone(AREAS.wide), narrow: tone(AREAS.narrow) };
}
