import * as assert from 'assert'
import { expect } from 'chai'
import * as vscode from 'vscode'

suite('Extension Integration Test Suite', () => {

  test('Extension should be present', () => {
    const extension = vscode.extensions.getExtension('ensui-dev.42header-multicampus')
    expect(extension).to.not.be.undefined
  })

  test('Extension should activate', async () => {
    const extension = vscode.extensions.getExtension('ensui-dev.42header-multicampus')
    await extension?.activate()
    expect(extension?.isActive).to.be.true
  })

  test('insertHeader command should be registered', async () => {
    const commands = await vscode.commands.getCommands(true)
    expect(commands).to.include('42header.insertHeader')
  })

  test('changeKeybinding command should be registered', async () => {
    const commands = await vscode.commands.getCommands(true)
    expect(commands).to.include('42header.changeKeybinding')
  })

  test('should insert header in new file', async () => {
    // Create a new JavaScript document
    const document = await vscode.workspace.openTextDocument({
      language: 'javascript',
      content: ''
    })

    const editor = await vscode.window.showTextDocument(document)

    // Execute the insert header command
    await vscode.commands.executeCommand('42header.insertHeader')

    // Check that header was inserted
    const text = editor.document.getText()
    expect(text).to.include('/* ************************************************************************** */')
    expect(text).to.include(':::      ::::::::')

    // Clean up
    await vscode.commands.executeCommand('workbench.action.closeActiveEditor')
  })

  test('should update existing header on save', async () => {
    // Create a document with existing header
    const initialHeader = `/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   test.js                                            :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: olduser <old@42.fr>                        +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2024/01/01 10:00:00 by olduser           #+#    #+#             */
/*   Updated: 2024/01/01 11:00:00 by olduser          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

console.log('test')`

    const document = await vscode.workspace.openTextDocument({
      language: 'javascript',
      content: initialHeader
    })

    const editor = await vscode.window.showTextDocument(document)

    // Make a small change to trigger update on save
    await editor.edit(editBuilder => {
      editBuilder.insert(new vscode.Position(13, 0), '\n// comment')
    })

    // Save document (should trigger header update)
    await document.save()

    const text = editor.document.getText()

    // Header should still be present
    expect(text).to.include('/* ************************************************************************** */')

    // Clean up
    await vscode.commands.executeCommand('workbench.action.closeActiveEditor')
  })

  test('should respect campus configuration', async () => {
    const config = vscode.workspace.getConfiguration('42header')

    // Set campus to 42lisboa.com
    await config.update('campus', '42lisboa.com', vscode.ConfigurationTarget.Global)
    await config.update('username', 'testuser', vscode.ConfigurationTarget.Global)

    const document = await vscode.workspace.openTextDocument({
      language: 'javascript',
      content: ''
    })

    const editor = await vscode.window.showTextDocument(document)
    await vscode.commands.executeCommand('42header.insertHeader')

    const text = editor.document.getText()
    expect(text).to.include('@student.42lisboa.com')

    // Clean up
    await config.update('campus', undefined, vscode.ConfigurationTarget.Global)
    await config.update('username', undefined, vscode.ConfigurationTarget.Global)
    await vscode.commands.executeCommand('workbench.action.closeActiveEditor')
  })
})
