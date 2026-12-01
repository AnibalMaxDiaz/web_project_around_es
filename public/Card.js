export class Card {
    constructor(data, templateSelector, handleCardClick) {
        this.data = data;
        this.templateSelector = templateSelector;
        this.handleCardClick = handleCardClick;
    }
    getTemplateElement() {
        const template = document.querySelector(this.templateSelector);
        if (!template) {
            throw new Error(`No se encontró la plantilla "${this.templateSelector}".`);
        }
        const cardElement = template.content.firstElementChild?.cloneNode(true);
        if (!(cardElement instanceof HTMLElement)) {
            throw new Error("La plantilla no contiene un elemento de tarjeta.");
        }
        return cardElement;
    }
    setEventListeners(cardElement, cardImage) {
        const likeButton = cardElement.querySelector(".card__like-button");
        const deleteButton = cardElement.querySelector(".card__delete-button");
        if (!likeButton || !deleteButton) {
            throw new Error("La plantilla de tarjeta no contiene sus botones.");
        }
        likeButton.addEventListener("click", () => {
            likeButton.classList.toggle("card__like-button_is-active");
        });
        deleteButton.addEventListener("click", () => {
            cardElement.remove();
        });
        cardImage.addEventListener("click", () => {
            this.handleCardClick(this.data);
        });
    }
    getCardElement() {
        const cardElement = this.getTemplateElement();
        const cardTitle = cardElement.querySelector(".card__title");
        const cardImage = cardElement.querySelector(".card__image");
        if (!cardTitle || !cardImage) {
            throw new Error("La plantilla de tarjeta no contiene título o imagen.");
        }
        cardTitle.textContent = this.data.name;
        cardImage.src = this.data.link;
        cardImage.alt = this.data.name;
        this.setEventListeners(cardElement, cardImage);
        return cardElement;
    }
}
