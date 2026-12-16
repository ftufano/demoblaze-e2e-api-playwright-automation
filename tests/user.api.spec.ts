import { randomUUID } from 'node:crypto';
import { APIRequestContext, expect, test } from '@playwright/test';
import userData from '../data/user.json';

function newUsername(): string {
  const dateSuffix = new Date().toISOString().replace(/\D/g, '');
  return `${userData.usernamePrefix}_${dateSuffix}_${randomUUID()}`;
}

function credentials(username: string, password: string) {
  return { username, password: Buffer.from(password, 'utf8').toString('base64') };
}

async function signUp(request: APIRequestContext, username: string): Promise<void> {
  const response = await request.post('/signup', {
    data: credentials(username, userData.password),
  });
  expect(response.status()).toBe(200);
  expect(await response.json()).toBe('');
}

async function logIn(request: APIRequestContext, username: string): Promise<string> {
  const response = await request.post('/login', {
    data: credentials(username, userData.password),
  });
  expect(response.status()).toBe(200);
  const body: unknown = await response.json();
  expect(body).toEqual(expect.stringMatching(/^Auth_token: .+/));
  if (typeof body !== 'string') {
    throw new Error('Expected login to return an authentication token string');
  }
  return body.slice('Auth_token: '.length);
}

test.describe('Demoblaze user API', () => {
  test('registers a new user', async ({ request }) => {
    await signUp(request, newUsername());
  });

  test('rejects login for a user that does not exist', async ({ request }) => {
    const response = await request.post('/login', {
      data: credentials(newUsername(), userData.password),
    });
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ errorMessage: 'User does not exist.' });
  });

  test('rejects a malformed token', async ({ request }) => {
    const response = await request.post('/check', { data: { token: 'not-a-token' } });
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ errorMessage: 'Bad parameter, token malformed.' });
  });

  test.describe('with a registered user', () => {
    let username: string;

    test.beforeEach(async ({ request }) => {
      username = newUsername();
      await signUp(request, username);
    });

    test('rejects duplicate registration', async ({ request }) => {
      const response = await request.post('/signup', {
        data: credentials(username, userData.password),
      });
      expect(response.status()).toBe(200);
      expect(await response.json()).toEqual({ errorMessage: 'This user already exist.' });
    });

    test('logs in with valid credentials', async ({ request }) => {
      await logIn(request, username);
    });

    test('rejects an incorrect password', async ({ request }) => {
      const response = await request.post('/login', {
        data: credentials(username, userData.wrongPassword),
      });
      expect(response.status()).toBe(200);
      expect(await response.json()).toEqual({ errorMessage: 'Wrong password.' });
    });

    test('checks the token returned by login', async ({ request }) => {
      const token = await logIn(request, username);
      const response = await request.post('/check', { data: { token } });
      expect(response.status()).toBe(200);
      expect(await response.json()).toMatchObject({ Item: { username, token } });
    });
  });
});
