import { test, expect } from '@playwright/test';

test.describe('Playwright API Testing Demo', () => {
  const baseUrl = 'https://jsonplaceholder.typicode.com';

  test('GET request and validate status + JSON payload', async ({ request }) => {
    const response = await request.get(`${baseUrl}/posts/1`);
    console.log('GET Status:', response.status());
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body = await response.json();
    console.log('GET Response JSON:', JSON.stringify(body, null, 2));
    expect(body.id).toBe(1);
    expect(body.userId).toBe(1);
    expect(typeof body.title).toBe('string');
  });

  test('POST request with JSON body and validate creation', async ({ request }) => {
    const payload = {
      title: 'Playwright API Demo',
      body: 'Testing POST requests in TypeScript',
      userId: 1,
    };

    const response = await request.post(`${baseUrl}/posts`, {
      data: payload,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log('POST Status:', response.status());
    expect(response.status()).toBe(201);

    const created = await response.json();
    console.log('POST Created JSON:', JSON.stringify(created, null, 2));
    expect(created.title).toBe(payload.title);
    expect(created.userId).toBe(payload.userId);
    expect(created.id).toBeTruthy();
  });

  test('Mock API response with page.route', async ({ page }) => {
    await page.route('https://example.com/api/status', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ status: 'healthy', mocked: true }),
      });
    });

    await page.setContent(`
      <pre id="out">loading</pre>
      <script>
        fetch('https://example.com/api/status')
          .then((r) => r.json())
          .then((data) => {
            document.getElementById('out').textContent = JSON.stringify(data);
          });
      </script>
    `);

    await expect(page.locator('#out')).toContainText('"mocked":true');
    const uiOutput = await page.locator('#out').textContent();
    console.log('Mocked UI Output:', uiOutput);
  });
});
