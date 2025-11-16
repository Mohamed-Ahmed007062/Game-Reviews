// Games.js

import { UI } from "./UI.js";
import { Details } from "./Details.js";

export class Games {

    constructor() {
        this.ui = new UI();
        this.details = new Details();
        this.loading = document.querySelector(".loding");

        this.getGames("mmorpg");
        this.addNavEvents();
    }

    async getGames(category) {
        this.loading.classList.remove("d-none");

        const options = {
            method: "GET",
            headers: {
                "x-rapidapi-key": "aae83e901dmshf04b5b79e906e0bp13f721jsn7831d9e1697e",
                "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com"
            }
        };

        let api = await fetch(
            `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`, 
            options
        );

        let response = await api.json();

        this.ui.displayGames(response);
        this.cardClickEvents();
        this.loading.classList.add("d-none");
    }

    addNavEvents() {
        document.querySelectorAll(".menu .nav-link").forEach(link => {
            link.addEventListener("click", () => {
                document.querySelector(".active")?.classList.remove("active");
                link.classList.add("active");

                let category = link.getAttribute("data-category");
                this.getGames(category);
            });
        });
    }

    cardClickEvents() {
        document.querySelectorAll(".card").forEach(card => {
            card.addEventListener("click", () => {
                let id = card.getAttribute("data-id");
                this.details.getDetails(id);
            });
        });
    }

}
