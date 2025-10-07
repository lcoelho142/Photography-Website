import {photoCardComponent} from './components/photoCardComponent.js'
import {clients} from './data.js'
const cardContainer = document.getElementById('card-container');

for(const client of clients) {
    cardContainer.innerHTML += photoCardComponent(
        `photos/${client.img}`,
        client.name,
        client.linkedin
    );
}