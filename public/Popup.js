export class Popup {
    constructor(selector) {
        this.boundEscClose = (event) => {
            this.handleEscClose(event);
        };
        const popupElement = document.querySelector(selector);
        if (!popupElement) {
            throw new Error(`No se encontró la ventana emergente "${selector}".`);
        }
        this.popupElement = popupElement;
    }
    handleEscClose(event) {
        if (event.key === "Escape") {
            this.close();
        }
    }
    open(..._args) {
        this.popupElement.classList.add("popup_is-opened");
        document.addEventListener("keydown", this.boundEscClose);
    }
    close() {
        this.popupElement.classList.remove("popup_is-opened");
        document.removeEventListener("keydown", this.boundEscClose);
    }
    setEventListeners() {
        const closeButton = this.popupElement.querySelector(".popup__close");
        if (!closeButton) {
            throw new Error("La ventana emergente no tiene botón para cerrarse.");
        }
        closeButton.addEventListener("click", () => this.close());
        this.popupElement.addEventListener("click", (event) => {
            if (event.target === event.currentTarget) {
                this.close();
            }
        });
    }
}
