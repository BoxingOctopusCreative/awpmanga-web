import { cookies } from 'next/headers';
import {
  AGE_VERIFICATION_COOKIE,
  isAgeGatedBookShelf,
  isAgeVerified,
} from '@/lib/age-verification';

jest.mock('next/headers', () => ({
  cookies: jest.fn(),
}));

const mockCookies = cookies as jest.MockedFunction<typeof cookies>;

describe('age-verification', () => {
  beforeEach(() => {
    mockCookies.mockReset();
  });

  describe('isAgeGatedBookShelf', () => {
    it('requires verification for adult shelf only', () => {
      expect(isAgeGatedBookShelf('adult')).toBe(true);
      expect(isAgeGatedBookShelf('all-ages')).toBe(false);
      expect(isAgeGatedBookShelf('ben-dunn-classics')).toBe(false);
    });
  });

  describe('isAgeVerified', () => {
    it('returns false when cookie is missing', async () => {
      mockCookies.mockResolvedValue({
        get: jest.fn().mockReturnValue(undefined),
      } as unknown as Awaited<ReturnType<typeof cookies>>);

      await expect(isAgeVerified()).resolves.toBe(false);
    });

    it('returns true when verification cookie is set', async () => {
      mockCookies.mockResolvedValue({
        get: jest.fn((name: string) =>
          name === AGE_VERIFICATION_COOKIE ? { value: '1' } : undefined
        ),
      } as unknown as Awaited<ReturnType<typeof cookies>>);

      await expect(isAgeVerified()).resolves.toBe(true);
    });
  });
});
