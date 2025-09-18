import { readFileSync } from 'node:fs';
import { parse } from "csv-parse/sync";
import { writeFileSync } from "fs";


interface games{
    name: string;
    rating: number;
}

export interface jsonform {
    averageRating: number
    games: games[];
}

let data = readFileSync("./src/games.csv", "utf-8")
let adatok = parse(data, {
    columns: true,
    skip_empty_lines: true,
    delimiter: ",",
    bom:true
}) as any[]
//console.log(adatok)

let gamesList:games[] = [];

adatok.map((game:any) =>{
    gamesList.push({
        name: game.név,
        rating: Number(game.értékelés)
    })
});


let sumRating = 0;

gamesList.forEach(element => {
    sumRating += element.rating
});
let avgRating = sumRating/gamesList.length;


gamesList.sort((a, b) => b.rating - a.rating);
//console.log(gamesList)

let kiiratas:jsonform = {averageRating: avgRating, games:gamesList}

writeFileSync("./public/ratings.json", JSON.stringify(kiiratas, null, 2), "utf-8");



//console.log(gamesList)

