/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { hasInstructions } from './index'
import { isChallengeSolved } from './helpers/helpers'

describe('hacking instructor', () => {
  describe('hasInstructions', () => {
    it('finds a tutorial by challenge key', () => {
      expect(hasInstructions('localXssChallenge')).toBe(true)
      expect(hasInstructions('exposedCredentialsChallenge')).toBe(true)
    })

    it('still finds a tutorial by its upstream challenge name', () => {
      expect(hasInstructions('DOM XSS')).toBe(true)
      expect(hasInstructions('Score Board')).toBe(true)
    })

    it('finds no tutorial for an unknown key or a display name', () => {
      expect(hasInstructions('unknownChallenge')).toBe(false)
      expect(hasInstructions('A renamed challenge')).toBe(false)
    })
  })

  describe('isChallengeSolved', () => {
    afterEach(() => {
      vi.unstubAllGlobals()
    })

    it('matches a renamed challenge by its key', async () => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        json: async () => ({ data: [{ key: 'loginAdminChallenge', name: 'A renamed challenge', solved: true }] })
      }))
      await expect(isChallengeSolved('loginAdminChallenge')).resolves.toBe(true)
    })

    it('returns false while the challenge is unsolved', async () => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        json: async () => ({ data: [{ key: 'loginAdminChallenge', name: 'Login Admin', solved: false }] })
      }))
      await expect(isChallengeSolved('loginAdminChallenge')).resolves.toBe(false)
    })
  })
})
