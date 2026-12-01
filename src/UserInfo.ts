import type { UserData } from "./types.js";

export interface UserInfoSelectors {
  nameSelector: string;
  descriptionSelector: string;
}

export class UserInfo {
  private readonly nameElement: HTMLElement;
  private readonly descriptionElement: HTMLElement;

  constructor({ nameSelector, descriptionSelector }: UserInfoSelectors) {
    const nameElement = document.querySelector<HTMLElement>(nameSelector);
    const descriptionElement =
      document.querySelector<HTMLElement>(descriptionSelector);

    if (!nameElement || !descriptionElement) {
      throw new Error("No se encontraron los elementos de información del usuario.");
    }

    this.nameElement = nameElement;
    this.descriptionElement = descriptionElement;
  }

  public getUserInfo(): UserData {
    return {
      name: this.nameElement.textContent ?? "",
      description: this.descriptionElement.textContent ?? "",
    };
  }

  public setUserInfo(userData: UserData): void {
    this.nameElement.textContent = userData.name;
    this.descriptionElement.textContent = userData.description;
  }
}
