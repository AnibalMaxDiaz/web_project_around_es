import type { FormValidatorConfig } from "../FormValidator.js";

export const defaultFormConfig: FormValidatorConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorVisibleClass: "popup__error_visible",
};
