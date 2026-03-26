import dgram from "node:dgram"
import { Player } from "domain/player";
import { Direction } from "domain/directions";
import { screenSize } from "domain/screen";

const server = dgram.createSocket("udp4");

let players: Player[] = [];
const clients: Map<string, Player> = new Map();

server.on("message", (buffer, rinfo) => {
    const [msg, param] = buffer.toString("utf-8").split(":") as [string, string];
    const playerId = `${rinfo.address}:${rinfo.port}`

    if(msg === "connecting") {
        const newPlayer = new Player(param)
        players.push(newPlayer)
        clients.set(playerId, newPlayer)
        console.log(`New player ${newPlayer.name} has connected!`)
    }

    if(msg === "disconnecting") {
        players = players.filter(p => p.name != param)
        clients.delete(playerId);
        console.log(`Player ${param} has diconnected.`)
    }

    if(msg === "move") {
        const direction = param as Direction
        const player = clients.get(playerId);
        if(player) player.move(direction, screenSize)
    }
})

server.bind(41234)

setInterval(() => {
    for (const [ playerId ] of clients.entries()) {
        const [address, port] = playerId.split(":") as [string, string];
        const playerObjs = players.map(({name, x ,y}) => ({name, x ,y}))
        server.send(JSON.stringify(playerObjs), parseInt(port), address)
    }
}, 50)