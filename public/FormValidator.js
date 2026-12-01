export class FormValidator {
    constructor(config, form) {
        this.config = config;
        this.form = form;
    }
    getInputs() {
        return this.form.querySelectorAll(this.config.inputSelector);
    }
    getErrorElement(input) {
        const errorElement = document.getElementById(`${input.id}-error`);
        if (!(errorElement instanceof HTMLElement)) {
            throw new Error(`No se encontró el mensaje de error para "${input.id}".`);
        }
        return errorElement;
    }
    clearInputError(input) {
        const errorElement = this.getErrorElement(input);
        errorElement.textContent = "";
        errorElement.classList.remove(this.config.errorVisibleClass);
        input.classList.remove(this.config.inputErrorClass);
        input.removeAttribute("aria-invalid");
    }
    checkInputValidity(input) {
        const errorElement = this.getErrorElement(input);
        if (!input.validity.valid) {
            errorElement.textContent = input.validationMessage;
            errorElement.classList.add(this.config.errorVisibleClass);
            input.classList.add(this.config.inputErrorClass);
            input.setAttribute("aria-invalid", "true");
            return;
        }
        this.clearInputError(input);
        input.setAttribute("aria-invalid", "false");
    }
    toggleButtonState() {
        const submitButton = this.form.querySelector(this.config.submitButtonSelector);
        if (!submitButton) {
            throw new Error("No se encontró el botón de envío del formulario.");
        }
        const isFormValid = Array.from(this.getInputs()).every((input) => input.validity.valid);
        submitButton.disabled = !isFormValid;
        submitButton.classList.toggle(this.config.inactiveButtonClass, !isFormValid);
    }
    handleInput(event) {
        const target = event.target;
        if (!(target instanceof HTMLInputElement) ||
            !target.matches(this.config.inputSelector)) {
            return;
        }
        this.checkInputValidity(target);
        this.toggleButtonState();
    }
    handleSubmit(event) {
        if (this.form.checkValidity()) {
            return;
        }
        event.preventDefault();
        this.getInputs().forEach((input) => this.checkInputValidity(input));
        this.toggleButtonState();
    }
    setEventListeners() {
        this.form.addEventListener("input", (event) => this.handleInput(event));
        this.form.addEventListener("submit", (event) => this.handleSubmit(event));
        this.toggleButtonState();
    }
    enableValidation() {
        this.setEventListeners();
    }
    resetValidation() {
        this.getInputs().forEach((input) => this.clearInputError(input));
        this.toggleButtonState();
    }
}
