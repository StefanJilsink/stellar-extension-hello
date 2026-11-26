// A minimal Stellar extension: one command that greets you with the name from its setting.
import { commands, notify, settings } from 'stellar/extension';

export async function activate(context) {
  context.subscriptions.push(
    commands.register('hello.greet', async () => {
      const name = (await settings.get('hello.name')) || 'wereld';
      notify({ title: `Hallo, ${name}!`, body: 'Groeten van de extensie Hello.' });
    }),
  );
}

export async function deactivate() {}
