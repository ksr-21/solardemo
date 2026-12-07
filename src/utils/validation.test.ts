import test from 'node:test';
import assert from 'node:assert/strict';
import { isSafeWebhookUrl, validateEnquiryPayload } from './validation';

test('accepts valid enquiry payload and returns sanitized data', () => {
  const res = validateEnquiryPayload(
    {
      fullName: 'Aarav Sharma',
      phone: '+91 98765 43210',
      email: 'Aarav.Sharma@Example.com ',
      state: 'Maharashtra',
      city: 'Pune',
      customerType: 'residential',
      monthlyBill: '₹6,000',
      interestedService: 'Residential Solar Solutions',
      additionalRequirements: 'Interested in 5 kW rooftop solar with net metering.',
      website: '',
      formLoadedAt: 1000,
    },
    { checkTiming: true, nowMs: 5000 }
  );

  assert.equal(res.valid, true);
  assert.equal(res.isSuspectedSpam, false);
  assert.equal(res.sanitized?.email, 'aarav.sharma@example.com');
});

test('rejects missing fields and invalid email/phone', () => {
  const res = validateEnquiryPayload({
    fullName: 'A',
    phone: '123',
    email: 'invalid-email',
    state: '',
    city: '',
    customerType: '',
    monthlyBill: '',
    interestedService: '',
    additionalRequirements: '',
  });

  assert.equal(res.valid, false);
  assert.ok(res.errors.fullName);
  assert.ok(res.errors.phone);
  assert.ok(res.errors.email);
  assert.ok(res.errors.state);
  assert.ok(res.errors.city);
});

test('flags honeypot and instantaneous bot submissions as spam', () => {
  const honeypotHit = validateEnquiryPayload({
    fullName: 'Bot User',
    phone: '+91 9876543210',
    email: 'bot@example.com',
    state: 'Delhi NCR',
    city: 'Delhi',
    customerType: 'residential',
    monthlyBill: '5000',
    interestedService: 'Residential Solar Solutions',
    website: 'https://spam.example',
  });
  assert.equal(honeypotHit.valid, false);
  assert.equal(honeypotHit.isSuspectedSpam, true);

  const tooFast = validateEnquiryPayload(
    {
      fullName: 'Fast Bot',
      phone: '+91 9876543210',
      email: 'fast@example.com',
      state: 'Delhi NCR',
      city: 'Delhi',
      customerType: 'residential',
      monthlyBill: '5000',
      interestedService: 'Residential Solar Solutions',
      formLoadedAt: 5000,
    },
    { checkTiming: true, nowMs: 5300 }
  );
  assert.equal(tooFast.valid, false);
  assert.equal(tooFast.isSuspectedSpam, true);
});

test('blocks SSRF internal/HTTP webhook URLs and allows public HTTPS URLs', () => {
  assert.equal(isSafeWebhookUrl('https://hooks.example.com/leads'), true);
  assert.equal(isSafeWebhookUrl('http://hooks.example.com/leads'), false);
  assert.equal(isSafeWebhookUrl('https://localhost:3000/hook'), false);
  assert.equal(isSafeWebhookUrl('https://169.254.169.254/latest/meta-data'), false);
  assert.equal(isSafeWebhookUrl('https://192.168.1.5/hook'), false);
});
