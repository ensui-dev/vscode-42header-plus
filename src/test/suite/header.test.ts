import * as assert from 'assert'
import { expect } from 'chai'
import moment from 'moment'
import { supportsLanguage, extractHeader, getHeaderInfo, renderHeader, HeaderInfo } from '../../header'

suite('Header Test Suite', () => {

  suite('supportsLanguage', () => {
    test('should return true for supported languages', () => {
      expect(supportsLanguage('javascript')).to.be.true
      expect(supportsLanguage('typescript')).to.be.true
      expect(supportsLanguage('c')).to.be.true
      expect(supportsLanguage('cpp')).to.be.true
      expect(supportsLanguage('python')).to.be.true
    })

    test('should return false for unsupported languages', () => {
      expect(supportsLanguage('plaintext')).to.be.false
      expect(supportsLanguage('markdown')).to.be.false
      expect(supportsLanguage('unknown')).to.be.false
    })
  })

  suite('extractHeader', () => {
    test('should extract header from file content', () => {
      const content = `/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   test.c                                             :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: user <user@42.fr>                          +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2025/01/01 12:00:00 by user              #+#    #+#             */
/*   Updated: 2025/01/01 13:00:00 by user             ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

int main() {}`

      const header = extractHeader(content)
      expect(header).to.not.be.null
      expect(header).to.include('test.c')
      expect(header).to.include('user <user@42.fr>')
    })

    test('should return null for content without header', () => {
      const content = 'int main() { return 0; }'
      const header = extractHeader(content)
      expect(header).to.be.null
    })
  })

  suite('getHeaderInfo', () => {
    test('should parse header info correctly', () => {
      const header = `/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   test.js                                            :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: testuser <test@42lisboa.com>               +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2025/01/01 12:00:00 by creator           #+#    #+#             */
/*   Updated: 2025/01/02 14:00:00 by updater          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */`

      const info = getHeaderInfo(header)
      expect(info.filename).to.equal('test.js')
      expect(info.author).to.include('testuser')
      expect(info.author).to.include('test@42lisboa.com')
      expect(info.createdBy).to.equal('creator')
      expect(info.updatedBy).to.equal('updater')
    })
  })

  suite('renderHeader', () => {
    test('should render header with correct format for JavaScript', () => {
      const headerInfo: HeaderInfo = {
        filename: 'example.js',
        author: 'johndoe <john@42lisboa.com>',
        createdBy: 'johndoe',
        createdAt: moment('2025-01-01 10:00:00'),
        updatedBy: 'johndoe',
        updatedAt: moment('2025-01-01 11:00:00')
      }

      const rendered = renderHeader('javascript', headerInfo)

      expect(rendered).to.include('example.js')
      expect(rendered).to.include('johndoe <john@42lisboa.com>')
      expect(rendered).to.include('johndoe')
      expect(rendered).to.include('/* ************************************************************************** */')
      expect(rendered).to.include('2025/01/01')
    })

    test('should render header with correct format for Python', () => {
      const headerInfo: HeaderInfo = {
        filename: 'script.py',
        author: 'janedoe <jane@42porto.com>',
        createdBy: 'janedoe',
        createdAt: moment('2025-01-01'),
        updatedBy: 'janedoe',
        updatedAt: moment('2025-01-01')
      }

      const rendered = renderHeader('python', headerInfo)

      expect(rendered).to.include('script.py')
      expect(rendered).to.include('janedoe <jane@42porto.com>')
      expect(rendered).to.include('#')
    })

    test('should pad fields correctly', () => {
      const headerInfo: HeaderInfo = {
        filename: 'a.c',
        author: 'x <x@42.fr>',
        createdBy: 'x',
        createdAt: moment('2025-01-01'),
        updatedBy: 'x',
        updatedAt: moment('2025-01-01')
      }

      const rendered = renderHeader('c', headerInfo)
      const lines = rendered.split('\n')

      // Check that all header lines have consistent length (accounting for delimiters)
      const headerLines = lines.filter(line => line.includes('*'))
      headerLines.forEach(line => {
        expect(line.length).to.be.greaterThan(70)
      })
    })
  })
})
