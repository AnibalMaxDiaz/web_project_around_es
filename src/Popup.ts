export class Popup<OpenArguments extends unknown[] = []> {
  protected readonly popupElement: HTMLElement;

  private readonly boundEscClose = (event: KeyboardEvent): void => {
    this.handleEscClose(event);
  };

  constructor(selector: string) {
    const popupElement = document.querySelector<HTMLElement>(selector);

    if (!popupElement) {
      throw new Error(`No se encontró la ventana emergente "${selector}".`);
    }

    this.popupElement = popupElement;
  }

  private handleEscClose(event: KeyboardEvent): void {
    if (event.key === "Escape") {
      this.close();
    }
  }

  public open(..._args: OpenArguments): void {
    this.popupElement.classList.add("popup_is-opened");
    document.addEventListener("keydown", this.boundEscClose);
  }

  public close(): void {
    this.popupElement.classList.remove("popup_is-opened");
    document.removeEventListener("keydown", this.boundEscClose);
  }

  public setEventListeners(): void {
    const closeButton =
      this.popupElement.querySelector<HTMLButtonElement>(".popup__close");

    if (!closeButton) {
      throw new Error("La ventana emergente no tiene botón para cerrarse.");
    }

    closeButton.addEventListener("click", () => this.close());
    this.popupElement.addEventListener("click", (event: MouseEvent) => {
      if (event.target === event.currentTarget) {
        this.close();
      }
    });
  }
}
