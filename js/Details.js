// Details.js

import { UI } from "./UI.js";

export class Details {

    constructor() {
        this.ui = new UI();
        this.loading = document.querySelector(".loding");

        document.getElementById("btnClose").addEventListener("click", () => {
            document.querySelector(".details").classList.add("d-none");
            document.querySelector(".games").classList.remove("d-none");
        });
    }

    async getDetails(id) {
        this.loading.classList.remove("d-none");

        const options = {
            method: "GET",
            headers: {
                "x-rapidapi-key": "aae83e901dmshf04b5b79e906e0bp13f721jsn7831d9e1697e",
                "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com"
            }
        };

        let api = await fetch(
            `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,
            options
        );

        let response = await api.json();

        this.ui.displayDetails(response);
        this.loading.classList.add("d-none");
    }

}
