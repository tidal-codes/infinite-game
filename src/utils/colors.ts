export function randomHarmonizedColor(): string {
    // Hue کاملاً آزاد
    const h = Math.floor(Math.random() * 360);

    // Saturation و Lightness در محدوده‌ای که پالت تو داشت
    const s = 55 + Math.random() * 15; // بین 55% تا 70%
    const l = 55 + Math.random() * 10; // بین 55% تا 65%

    return hslToHex(h, s, l);
}

function hslToHex(h: number, s: number, l: number): string {
    s /= 100;
    l /= 100;

    const k = (n: number) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);

    const f = (n: number) =>
        l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));

    const toHex = (x: number) =>
        Math.round(x * 255)
            .toString(16)
            .padStart(2, "0");

    return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}
