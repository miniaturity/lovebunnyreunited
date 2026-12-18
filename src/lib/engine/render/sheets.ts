import tileSheetUrl from "#lib/assets/spritesheets/spritesheet.png";
import characterSheetUrl from "#lib/assets/spritesheets/entitysheet.png";
import indicatorSheetUrl from "#lib/assets/images/game/indicator.png";

export interface Sheets {
    tiles: HTMLImageElement;
    characters: HTMLImageElement;
    indicators: HTMLImageElement;
}

function loadImage(src: string) {
    return new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

export async function loadSheets(): Promise<Sheets> {
    const [tiles, characters, indicators] = await Promise.all([
        loadImage(tileSheetUrl),
        loadImage(characterSheetUrl),
        loadImage(indicatorSheetUrl)
    ]);
    return { tiles, characters, indicators };
}