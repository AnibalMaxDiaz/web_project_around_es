import { Popup } from "./Popup.js";
export class PopupWithImage extends Popup {
    constructor(selector) {
        super(selector);
        const popupImage = this.popupElement.querySelector(".popup__image");
        const popupCaption = this.popupElement.querySelector(".popup__caption");
        if (!popupImage || !popupCaption) {
            throw new Error("La ventana de imagen no contiene imagen o leyenda.");
        }
        this.popupImage = popupImage;
        this.popupCaption = popupCaption;
    }
    open(data) {
        this.popupImage.src = data.link;
        this.popupImage.alt = data.name;
        this.popupCaption.textContent = data.name;
        super.open(data);
    }
}
