"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const plugin = require("../index.js");

function registerCommand() {
    let command;
    plugin.onServerStart({
        Commands: {
            add(name, definition) {
                assert.equal(name, "closepms");
                command = definition;
            },
        },
    });
    return command;
}

test("closes every query on the current network, including the active query", () => {
    const lobby = { id: 1, type: "lobby" };
    const activeQuery = { id: 2, type: "query", name: "alice" };
    const otherQuery = { id: 3, type: "query", name: "bob" };
    const channel = { id: 4, type: "channel" };
    const special = { id: 5, type: "special" };
    const network = {
        channels: [lobby, activeQuery, otherQuery, channel, special],
        getLobby: () => lobby,
    };
    const command = registerCommand();
    const closed = [];

    assert.equal(command.allowDisconnected, true);
    command.input({
        runAsUser(text, targetId) {
            assert.equal(targetId, lobby.id);
            const [commandName, queryName] = text.split(" ");
            assert.equal(commandName, "/part");
            const index = network.channels.findIndex(({ name }) => name === queryName);
            assert.ok(index >= 0);
            const [query] = network.channels.splice(index, 1);
            closed.push(query.id);
        },
    }, { network, chan: activeQuery });

    assert.deepEqual(closed, [activeQuery.id, otherQuery.id]);
    assert.deepEqual(network.channels, [lobby, channel, special]);
});

test("does nothing on a network without queries", () => {
    const command = registerCommand();
    const channel = { id: 1, type: "channel" };
    command.input({ runAsUser: () => assert.fail("Unexpected command") }, {
        network: { channels: [channel] },
        chan: channel,
    });
});
