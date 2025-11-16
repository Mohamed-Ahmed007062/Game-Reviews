// UI.js

export class UI {

    displayGames(data) {
        let cartona = "";

        data.forEach(game => {
            cartona += `
            <div class="col-md-6 col-lg-4 col-xl-3">
                <div class="card h-100 bg-transparent" role="button"
                     data-id="${game.id}">
                     
                    <div class="card-body">
                        <figure class="position-relative">
                            <img class="card-img-top object-fit-cover h-100"
                                 src="${game.thumbnail}" alt="">
                        </figure>

                        <figcaption>
                            <div class="hstack justify-content-between">
                                <h3 class="h6 small text-white">${game.title}</h3>
                                <span class="badge text-bg-primary p-2">Free</span>
                            </div>

                            <p class="card-text small text-center opacity-50 text-light">
                                ${game.short_description.split(" ", 8).join(",")}
                            </p>
                        </figcaption>
                    </div>

                    <footer class="card-footer small hstack justify-content-between">
                        <span class="badge badge-color">${game.genre}</span>
                        <span class="badge badge-color">${game.platform}</span>
                    </footer>

                </div>
            </div>`;
        });

        document.getElementById("gameData").innerHTML = cartona;
    }

    displayDetails(g) {

        document.querySelector(".games").classList.add("d-none");
        document.querySelector(".details").classList.remove("d-none");

        let cartona = `
            <div class="col-md-4">
                <img src="${g.thumbnail}" class="w-100">
            </div>

            <div class="col-md-8">

                <h3>Title: ${g.title}</h3>

                <p>Category: <span class="badge text-bg-info">${g.genre}</span></p>
                <p>Platform: <span class="badge text-bg-info">${g.platform}</span></p>
                <p>Status: <span class="badge text-bg-info">${g.status}</span></p>

                <p class="small">${g.description}</p>

                <a class="btn btn-outline-warning text-white"
                   href="${g.game_url}" target="_blank">Show Game</a>

            </div>
        `;

        document.getElementById("detailsContent").innerHTML = cartona;
    }

}
