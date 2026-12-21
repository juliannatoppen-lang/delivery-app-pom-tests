import { Locator, Page, expect } from '@playwright/test'
import { AuthorizedPage } from './authorized-page'

export class OrderNotFoundPage extends AuthorizedPage {
  readonly notFoundContainer: Locator

  constructor(page: Page) {
    super(page)
    this.notFoundContainer = page.getByRole('heading', { name: /not found/i })
  }

  async checkOrderNotFound() {
    await expect(this.notFoundContainer).toBeVisible()
  }
}
