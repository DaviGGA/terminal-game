import { isDirection } from "../domain/directions";
import dgram from "node:dgram";
import blessed from "blessed";
import { screenSize } from "domain/screen";

const screen = blessed.screen({
    smartCSR: true
})

const world = blessed.box({
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    tags: true
})

screen.append(world)

screen.render();

const client = dgram.createSocket("udp4");
const name = parseFloat(Math.random().toFixed(3)) * 1000

client.send(`connecting:${name}`, 41234, "localhost")

client.on("message", (msg, _) => {
    const players = JSON.parse(msg.toString("utf-8"));
    
    const grid = Array.from({ length: screenSize.height }, () =>
        Array(screenSize.width).fill(" ")
    );

    for (const p of players) {
        const playerColor = p.name == name ? "green" : "white";
        (grid as any)[p.y][p.x] = `{${playerColor}-fg}▀{/${playerColor}-fg}`;
    }

    world.setContent(
        grid.map(row => row.join("")).join("\n")
    );

    screen.render();
    
})

process.stdin.setRawMode(true)

const CTRL_C = "\u0003"

process.stdin.on("data", (keyBuffer) => {
    if (keyBuffer == CTRL_C) { 
        process.stdin.setRawMode(false);
        client.send(
            `disconnecting:${name}`, 
            41234, 
            "localhost", 
            (_err) => process.exit()
        );
    }

    const key = keyBuffer.toString("utf-8");

    if(isDirection(key)) {
        client.send(`move:${key}`, 41234, "localhost");
    }
})