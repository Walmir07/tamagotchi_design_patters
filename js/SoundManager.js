// PADRÃO OBSERVER: recebe notificações do Pig e reproduz os sons correspondentes.
export class SoundManager {
    constructor() {
        this.sounds = {
            normal: new Audio("./audios/pig-normal.mp3"),
            happy: new Audio("./audios/pig-happy.mp3"),
            sad: new Audio("./audios/pig-sad.mp3"),
            eating: new Audio("./audios/pig-eating.mp3")
        };
        this.lastMood = null;
    }

    play(soundName) {
        const sound = this.sounds[soundName];
        if (!sound) return;

        Object.values(this.sounds).forEach(audio => {
            audio.pause();
            audio.currentTime = 0;
        });

        sound.play().catch(() => {});
    }

    update(pig, event) {
        const moodName = pig.mood.getSoundName();

        if (event?.type === "start") {
            this.lastMood = moodName;
            return;
        }

        if (pig.isDead) {
            if (this.lastMood !== "dead_played") {
                this.play("sad");
                this.lastMood = "dead_played";
            }
            return;
        }

        if (event?.type === "feed") {
            this.play("eating");

            if (moodName === "happy") {
                setTimeout(() => {
                    if (!pig.isDead && pig.mood.getSoundName() === "happy") {
                        this.play("happy");
                    }
                }, 1400);
            }

            this.lastMood = pig.mood.getSoundName();
            return;
        }

        if (event?.type === "affection") {
            this.play("happy");
            this.lastMood = moodName;
            return;
        }

        if (event?.type === "scold") {
            this.play("normal");
            this.lastMood = moodName;
            return;
        }

        if (moodName !== this.lastMood) {
            if (moodName !== "normal") {
                this.play(moodName);
            }
            this.lastMood = moodName;
        }
    }
}