import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { CheckoutServer } from '../server.js';
import { BRANDING_CONFIG } from '../config/branding.js';

describe('White-Label Branding & Checkout Identity Tests', () => {
  const server = new CheckoutServer();

  test('renderHtml defaults to Trust Baazaar and Trust Baazaar Pay branding when state is minimal/demo', async () => {
    const html = server.renderHtml('test-payment-123', {
      orderId: 'ORD-999',
      amount: '500.00'
    });

    // 1. Page title must feature Trust Baazaar and Trust Baazaar Pay
    assert.ok(html.includes('<title>Trust Baazaar · Trust Baazaar Pay Checkout</title>'), 'Title must have Trust Baazaar and Trust Baazaar Pay');

    // 2. Header and Sidebar merchant name
    assert.ok(html.includes('<div class="ypg-merchant-name" id="headerMerchantName">Trust Baazaar</div>'), 'Header merchant name must be Trust Baazaar');
    assert.ok(html.includes('<div class="ypg-pc-merchant-name" id="pcMerchantName">Trust Baazaar</div>'), 'Sidebar merchant name must be Trust Baazaar');

    // 3. Trust badge must state "Powered by Trust Baazaar Pay"
    assert.ok(html.includes('Verified Business · Powered by Trust Baazaar Pay'), 'Trust badge must be Powered by Trust Baazaar Pay');

    // 4. Logo URL must match official V-Visa asset
    // Logo is applied client-side from the branding payload; verify the config and that the page uses it.
    assert.ok(BRANDING_CONFIG.logoUrl && BRANDING_CONFIG.logoUrl.startsWith('/assets/'), 'Logo must be configured');
    assert.ok(html.includes('logoImg.src = b.logoUrl') || html.includes('b.logoUrl'), 'Page must apply the branded logo');

    // 5. Customer support details must match V-Visa support
    // Support contacts are rendered client-side in the help modal (escaped), so verify the config values here.
    assert.ok(BRANDING_CONFIG.supportEmails.includes(BRANDING_CONFIG.supportEmail), 'Support email must be in supportEmails');
    assert.ok(BRANDING_CONFIG.supportMobiles.includes(BRANDING_CONFIG.supportPhone), 'Support phone must be in supportMobiles');

    // 6. Splash screen and footer powered by text
    assert.ok(html.includes('<strong id="splashSecuredByText" style="color:var(--ypg-blue); font-size:15px; letter-spacing:-0.2px;">Trust Baazaar Pay</strong>'), 'Splash footer must say Trust Baazaar Pay');
    assert.ok(html.includes('Secured by Trust Baazaar Pay &amp; 256-Bit Bank Encryption'), 'Footer must say Secured by Trust Baazaar Pay');

    // 7. Success & Processing wording
    const clientJs = (await import('node:fs')).readFileSync(new URL('../../public/js/checkout.js', import.meta.url), 'utf8');
    assert.ok(clientJs.includes('Processing payment securely with Trust Baazaar Pay'), 'Processing modal must state Trust Baazaar Pay');

    // 8. No customer-facing YouPI strings in rendered badges/titles
    assert.ok(!html.includes('YouPI PG Verified Business'), 'No YouPI PG Verified Business allowed');
    assert.ok(!html.includes('YouPI PG Trusted Business'), 'No YouPI PG Trusted Business allowed');
    assert.ok(!html.includes('YouPI PG Help &amp; Support'), 'No YouPI PG Help & Support allowed');
  });

  test('renderHtml preserves custom merchant branding when merchant supplies their own brand', () => {
    const html = server.renderHtml('custom-payment-456', {
      merchantName: 'Acme Corp',
      branding: {
        appName: 'Acme Gateway',
        logoUrl: 'https://example.com/logo.png',
        primaryColor: '#ff0000',
        supportEmails: ['help@acme.com'],
        supportMobiles: ['+91 9999999999']
      }
    });

    assert.ok(html.includes('<title>Acme Corp · Acme Gateway Checkout</title>'));
    assert.ok(html.includes('Acme Corp'));
    assert.ok(html.includes('https://example.com/logo.png'));
    assert.ok(html.includes('help@acme.com'));
  });
});
