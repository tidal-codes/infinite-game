type Sound = "bubble" | "pop";

const SOUND_URLS: Record<Sound, string> = {
    bubble: "/sounds/bubble.wav",
    pop: "/sounds/pop.wav",
};

export default function useSfx() {
    const play = (sound: Sound) => {
        const audio = new Audio(SOUND_URLS[sound]);

        void audio.play().catch(() => { });
    };

    return { play };
}