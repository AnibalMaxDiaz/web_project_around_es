import { Card } from "./Card.js";
import { FormValidator } from "./FormValidator.js";
import { PopupWithForm } from "./PopupWithForm.js";
import { PopupWithImage } from "./PopupWithImage.js";
import { Section } from "./Section.js";
import { UserInfo } from "./UserInfo.js";
import { defaultFormConfig } from "./utils/constants.js";
import type { CardData, UserData } from "./types.js";

const initialCards: CardData[] = [
  {
    name: "Valle de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montañas Calvas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional de la Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  descriptionSelector: ".profile__description",
});
const imagePopup = new PopupWithImage("#image-popup");
const editProfilePopup = new PopupWithForm((values) => {
  userInfo.setUserInfo({
    name: values.name,
    description: values.description,
  } satisfies UserData);
}, "#edit-popup");
const addCardPopup = new PopupWithForm((values) => {
  cardSection.addItem(
    new Card(
      {
        name: values["place-name"],
        link: values.link,
      },
      "#card__template",
      (cardData) => imagePopup.open(cardData),
    ).getCardElement(),
  );
}, "#new-card-popup");
const cardSection = new Section<CardData>(
  {
    items: initialCards,
    renderer: (cardData) =>
      new Card(
        cardData,
        "#card__template",
        (selectedCard) => imagePopup.open(selectedCard),
      ).getCardElement(),
  },
  ".cards__list",
);

const editProfileForm =
  document.querySelector<HTMLFormElement>("#edit-profile-form");
const addCardForm = document.querySelector<HTMLFormElement>("#new-card-form");
const editProfileButton = document.querySelector<HTMLButtonElement>(
  ".profile__edit-button",
);
const addCardButton = document.querySelector<HTMLButtonElement>(
  ".profile__add-button",
);
const profileNameInput = document.querySelector<HTMLInputElement>(
  ".popup__input_type_name",
);
const profileDescriptionInput = document.querySelector<HTMLInputElement>(
  ".popup__input_type_description",
);

if (
  !editProfileForm ||
  !addCardForm ||
  !editProfileButton ||
  !addCardButton ||
  !profileNameInput ||
  !profileDescriptionInput
) {
  throw new Error("No se encontraron los elementos necesarios de la página.");
}

const editProfileValidator = new FormValidator(
  defaultFormConfig,
  editProfileForm,
);
const addCardValidator = new FormValidator(defaultFormConfig, addCardForm);

editProfileValidator.enableValidation();
addCardValidator.enableValidation();
editProfilePopup.setEventListeners();
addCardPopup.setEventListeners();
imagePopup.setEventListeners();
cardSection.renderItems();

editProfileButton.addEventListener("click", () => {
  const currentUserInfo = userInfo.getUserInfo();
  profileNameInput.value = currentUserInfo.name;
  profileDescriptionInput.value = currentUserInfo.description;
  editProfileValidator.resetValidation();
  editProfilePopup.open();
});

addCardButton.addEventListener("click", () => {
  addCardValidator.resetValidation();
  addCardPopup.open();
});
