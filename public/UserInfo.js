export class UserInfo {
    constructor({ nameSelector, descriptionSelector }) {
        const nameElement = document.querySelector(nameSelector);
        const descriptionElement = document.querySelector(descriptionSelector);
        if (!nameElement || !descriptionElement) {
            throw new Error("No se encontraron los elementos de información del usuario.");
        }
        this.nameElement = nameElement;
        this.descriptionElement = descriptionElement;
    }
    getUserInfo() {
        return {
            name: this.nameElement.textContent ?? "",
            description: this.descriptionElement.textContent ?? "",
        };
    }
    setUserInfo(userData) {
        this.nameElement.textContent = userData.name;
        this.descriptionElement.textContent = userData.description;
    }
}
