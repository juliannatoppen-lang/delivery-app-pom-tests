import { Locator, Page, expect } from '@playwright/test'
import { Button } from '../atoms/Button'

export abstract class BasePage {
  readonly page: Page
  readonly languageSwitcherEn: Button
  readonly languageSwitcherRu: Button
  readonly privacyPolicyLink: Locator
  readonly cookiePolicyLink: Locator
  readonly termsOfServiceLink: Locator

  protected constructor(page: Page) {
    this.page = page
    this.languageSwitcherEn = new Button(page.getByRole('button', { name: 'EN', exact: true }))
    this.languageSwitcherRu = new Button(page.getByRole('button', { name: 'RU', exact: true }))
    this.privacyPolicyLink = page.getByRole('link', { name: 'Privacy Policy' })
    this.cookiePolicyLink = page.getByRole('link', { name: 'Cookie Policy' })
    this.termsOfServiceLink = page.getByRole('link', { name: 'Terms of Service' })
  }

  async checkFooterElements() {
    await this.languageSwitcherEn.checkVisible()
    await this.languageSwitcherRu.checkVisible()
    await expect(this.privacyPolicyLink).toBeVisible()
    await expect(this.cookiePolicyLink).toBeVisible()
    await expect(this.termsOfServiceLink).toBeVisible()
  }
}
