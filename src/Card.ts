import type { CardData } from "./types.js";

export class Card {
  private readonly data: CardData;
  private readonly templateSelector: string;
  private readonly handleCardClick: (data: CardData) => void;

  constructor(
    data: CardData,
    templateSelector: string,
    handleCardClick: (data: CardData) => void,
  ) {
    this.data = data;
    this.templateSelector = templateSelector;
    this.handleCardClick = handleCardClick;
  }

  private getTemplateElement(): HTMLElement {
    const template = document.querySelector<HTMLTemplateElement>(
      this.templateSelector,
    );

    if (!template) {
      throw new Error(`No se encontró la plantilla "${this.templateSelector}".`);
    }

    const cardElement = template.content.firstElementChild?.cloneNode(true);

    if (!(cardElement instanceof HTMLElement)) {
      throw new Error("La plantilla no contiene un elemento de tarjeta.");
    }

    return cardElement;
  }

  private setEventListeners(
    cardElement: HTMLElement,
    cardImage: HTMLImageElement,
  ): void {
    const likeButton =
      cardElement.querySelector<HTMLButtonElement>(".card__like-button");
    const deleteButton =
      cardElement.querySelector<HTMLButtonElement>(".card__delete-button");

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

  public getCardElement(): HTMLElement {
    const cardElement = this.getTemplateElement();
    const cardTitle = cardElement.querySelector<HTMLElement>(".card__title");
    const cardImage =
      cardElement.querySelector<HTMLImageElement>(".card__image");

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
