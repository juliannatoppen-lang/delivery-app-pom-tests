import { Page } from '@playwright/test'
import { BasePage } from './base-page'
import { Button } from '../atoms/Button'
import { Input } from '../atoms/Input'

export abstract class AuthorizedPage extends BasePage {
  readonly statusButton: Button
  readonly logoutButton: Button
  readonly searchOrderInput: Input
  readonly searchOrderSubmitButton: Button

  protected constructor(page: Page) {
    super(page)
    this.statusButton = new Button(page.getByTestId('openStatusPopup-button'))
    this.logoutButton = new Button(page.getByTestId('logout-button'))
    this.searchOrderInput = new Input(page.getByTestId('searchOrder-input'))
    this.searchOrderSubmitButton = new Button(page.getByTestId('searchOrder-submitButton'))
  }

  async checkAuthorizedElements() {
    await this.statusButton.checkVisible()
    await this.logoutButton.checkVisible()
  }

  async searchOrder(orderId: string) {
    await this.statusButton.click()
    await this.searchOrderInput.fill(orderId)
    await this.searchOrderSubmitButton.click()
  }

  async logout() {
    await this.logoutButton.click()
  }
}
