import { Locator, Page, expect } from '@playwright/test'
import { AuthorizedPage } from './authorized-page'

export class OrderFoundPage extends AuthorizedPage {
  readonly orderItem: Locator

  constructor(page: Page) {
    super(page)
    this.orderItem = page.getByTestId('order-item-0')
  }

  async checkOrderFound() {
    await expect(this.orderItem).toBeVisible()
  }
}
