import { expect } from 'chai';
import Socket from '@/lib/Socket';

describe('Socket', () => {
  it('delivers messages to listeners only after start and closes on stop', () => {
    let closed = false;
    const connection = { close: () => { closed = true; } };
    const socket = new Socket(() => connection);
    const messages = [];
    const listener = socket.addListener((message) => messages.push(message));

    expect(socket.isRunning()).to.equal(false);
    socket.start();
    expect(socket.ws).to.equal(connection);
    expect(socket.isRunning()).to.equal(true);
    connection.onmessage({ data: '{"ok":true}' });
    socket.removeListener(listener);
    connection.onmessage({ data: '{"ok":false}' });
    expect(messages).to.eql([{ ok: true }]);
    socket.stop();
    expect(closed).to.equal(true);
    expect(socket.isRunning()).to.equal(false);
  });
});
