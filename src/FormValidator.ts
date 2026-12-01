export interface FormValidatorConfig {
  inputSelector: string;
  submitButtonSelector: string;
  inactiveButtonClass: string;
  inputErrorClass: string;
  errorVisibleClass: string;
}

export class FormValidator {
  private readonly config: FormValidatorConfig;
  private readonly form: HTMLFormElement;

  constructor(config: FormValidatorConfig, form: HTMLFormElement) {
    this.config = config;
    this.form = form;
  }

  private getInputs(): NodeListOf<HTMLInputElement> {
    return this.form.querySelectorAll<HTMLInputElement>(
      this.config.inputSelector,
    );
  }

  private getErrorElement(input: HTMLInputElement): HTMLElement {
    const errorElement = document.getElementById(`${input.id}-error`);

    if (!(errorElement instanceof HTMLElement)) {
      throw new Error(`No se encontró el mensaje de error para "${input.id}".`);
    }

    return errorElement;
  }

  private clearInputError(input: HTMLInputElement): void {
    const errorElement = this.getErrorElement(input);
    errorElement.textContent = "";
    errorElement.classList.remove(this.config.errorVisibleClass);
    input.classList.remove(this.config.inputErrorClass);
    input.removeAttribute("aria-invalid");
  }

  private checkInputValidity(input: HTMLInputElement): void {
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

  private toggleButtonState(): void {
    const submitButton = this.form.querySelector<HTMLButtonElement>(
      this.config.submitButtonSelector,
    );

    if (!submitButton) {
      throw new Error("No se encontró el botón de envío del formulario.");
    }

    const isFormValid = Array.from(this.getInputs()).every(
      (input) => input.validity.valid,
    );
    submitButton.disabled = !isFormValid;
    submitButton.classList.toggle(
      this.config.inactiveButtonClass,
      !isFormValid,
    );
  }

  private handleInput(event: Event): void {
    const target = event.target;

    if (
      !(target instanceof HTMLInputElement) ||
      !target.matches(this.config.inputSelector)
    ) {
      return;
    }

    this.checkInputValidity(target);
    this.toggleButtonState();
  }

  private handleSubmit(event: SubmitEvent): void {
    if (this.form.checkValidity()) {
      return;
    }

    event.preventDefault();
    this.getInputs().forEach((input) => this.checkInputValidity(input));
    this.toggleButtonState();
  }

  private setEventListeners(): void {
    this.form.addEventListener("input", (event: Event) =>
      this.handleInput(event),
    );
    this.form.addEventListener("submit", (event: SubmitEvent) =>
      this.handleSubmit(event),
    );
    this.toggleButtonState();
  }

  public enableValidation(): void {
    this.setEventListeners();
  }

  public resetValidation(): void {
    this.getInputs().forEach((input) => this.clearInputError(input));
    this.toggleButtonState();
  }
}
