"use strict";

const closePMsCommand = {
    input(client, { network, chan }) {
        // The issuing tab must stay open until all /part commands have run.
        const source = chan.type === "query" ? network.getLobby() : chan;
        const queries = network.channels.filter((channel) => channel.type === "query");

        for (const query of queries) {
            client.runAsUser(`/part ${query.name}`, source.id);
        }
    },
    allowDisconnected: true,
};

module.exports = {
    onServerStart: api => {
        api.Commands.add("closepms", closePMsCommand);
    },
};
