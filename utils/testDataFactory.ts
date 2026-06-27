export interface LoginUser {
  username: string;
  password: string;
}

export interface ScenarioPlan {
  name: string;
  steps: string[];
  expected: string[];
}

export function buildLoginUser(overrides?: Partial<LoginUser>): LoginUser {
  return {
    username: 'tomsmith',
    password: 'SuperSecretPassword!',
    ...overrides,
  };
}

export function generateLoginScenario(name: string): ScenarioPlan {
  return {
    name,
    steps: [
      'Open the login page',
      'Enter the username',
      'Enter the password',
      'Submit the login form',
    ],
    expected: [
      'User lands on the secure area',
      'Success message is visible',
      'Logout action is available',
    ],
  };
}
