import { Popup } from "./Popup.js";
import type { FormValues } from "./types.js";

export type FormSubmitCallback = (values: FormValues) => void;

export class PopupWithForm extends Popup {
  private readonly form: HTMLFormElement;
  private readonly submitCallback: FormSubmitCallback;

  constructor(submitCallback: FormSubmitCallback, selector: string) {
    super(selector);

    const form = this.popupElement.querySelector<HTMLFormElement>("form");

    if (!form) {
      throw new Error("La ventana emergente no contiene un formulario.");
    }

    this.form = form;
    this.submitCallback = submitCallback;
  }

  private getInputValues(): FormValues {
    const inputValues: FormValues = {};
    const inputs = this.form.querySelectorAll<HTMLInputElement>("input");

    inputs.forEach((input) => {
      inputValues[input.name] = input.value;
    });

    return inputValues;
  }

  public override setEventListeners(): void {
    super.setEventListeners();
    this.form.addEventListener("submit", (event: SubmitEvent) => {
      event.preventDefault();

      if (!this.form.checkValidity()) {
        return;
      }

      this.submitCallback(this.getInputValues());
      this.close();
    });
  }

  public override close(): void {
    this.form.reset();
    super.close();
  }
}
