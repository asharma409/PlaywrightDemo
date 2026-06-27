import { Page } from '@playwright/test';
import { withAdaptiveSelector } from '../utils/selfHealing';

export class AccelQLoginPage {
  private page: Page;
  private readonly baseUrl = 'https://qbank.accelq.com';

  private readonly usernameInput = 'input[placeholder="Username"]';
  private readonly passwordInput = 'input[placeholder="Password"]';
  private readonly signInButton = 'button:has-text("Sign In")';
  private readonly welcomeBackText = 'text=Welcome back!';

  constructor(page: Page) {
    this.page = page;
  }

  async goto(): Promise<void> {
    await this.page.goto(this.baseUrl);
  }

  async login(username: string, password: string): Promise<void> {
    await this.fillWithRetry('Username', username, 'textbox');
    await this.fillWithRetry('Password', password, 'textbox');
    await this.clickWithRetry('Sign In', 'button');
    await this.page.waitForURL(/account\//, { timeout: 15000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  private async fillWithRetry(name: string, value: string, type: 'textbox' | 'button' | 'link' = 'textbox'): Promise<void> {
    await withAdaptiveSelector(this.page, name, async (selector) => {
      await this.page.locator(selector).fill(value);
    }, type);
  }

  private async clickWithRetry(name: string, type: 'textbox' | 'button' | 'link' = 'button'): Promise<void> {
    await withAdaptiveSelector(this.page, name, async (selector) => {
      await this.page.locator(selector).click();
    }, type);
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async isWelcomeBackVisible(): Promise<boolean> {
    await this.page.waitForSelector(this.welcomeBackText, { timeout: 10000 });
    return await this.page.locator(this.welcomeBackText).isVisible();
  }
}
