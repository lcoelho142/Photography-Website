export function photoCardComponent(imageLink, name, linkedIn) {
    return `<div class='card'>
                <img src='${imageLink}' class='portfolio-img'>

                <a class='linkedin-link' href='${linkedIn}'> 
                    <i class="fa-brands fa-square-linkedin"></i>
                    ${name} 
                </a>
            </div>`;
}
