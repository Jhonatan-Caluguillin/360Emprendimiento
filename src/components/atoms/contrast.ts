import { colors } from '@/theme';

/** Determina el texto más legible entre blanco y tinta para un color HEX del tema. */
export function foregroundFor(hex: string) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return colors.text;
  const luminance = (value: string) => {
    const channels = [1, 3, 5].map(i => {
      const s = parseInt(value.slice(i, i + 2), 16) / 255;
      return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  };
  const background = luminance(hex);
  const contrast = (text: string) => {
    const foreground = luminance(text);
    return (Math.max(background, foreground) + 0.05) / (Math.min(background, foreground) + 0.05);
  };
  return contrast(colors.card) >= contrast(colors.text) ? colors.card : colors.text;
}
