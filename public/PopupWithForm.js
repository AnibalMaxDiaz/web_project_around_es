import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    constructor(submitCallback, selector) {
        super(selector);
        const form = this.popupElement.querySelector("form");
        if (!form) {
            throw new Error("La ventana emergente no contiene un formulario.");
        }
        this.form = form;
        this.submitCallback = submitCallback;
    }
    getInputValues() {
        const inputValues = {};
        const inputs = this.form.querySelectorAll("input");
        inputs.forEach((input) => {
            inputValues[input.name] = input.value;
        });
        return inputValues;
    }
    setEventListeners() {
        super.setEventListeners();
        this.form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!this.form.checkValidity()) {
                return;
            }
            this.submitCallback(this.getInputValues());
            this.close();
        });
    }
    close() {
        this.form.reset();
        super.close();
    }
}
