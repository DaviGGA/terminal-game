import { Directions, type Direction } from "./directions"
import { ScreenSize } from "./screen";

export class Player {
    private _x: number;
    private _y: number;
    private _name: string;

    constructor(name: string, x: number = 0, y: number = 0) {
        this._x = x;
        this._y = y;
        this._name = name;
    }

    move(direction: Direction, screen: ScreenSize) {
        switch (direction) {
            case Directions.UP:
                const upOutOfBorder = this._y <= 0
                this._y -= upOutOfBorder ? 0 : 1;
                break;
            case Directions.DOWN:
                const downOutOfBorder = this._y + 1 >= screen.height
                this._y += downOutOfBorder ? 0 : 1;
                break;
            case Directions.RIGHT:
                const rightOutOfBorder = this._x >= screen.width
                this._x += rightOutOfBorder ? 0 : 1;
                break;
            case Directions.LEFT:
                const leftOutOfBorder = this._x <= 0
                this._x -= leftOutOfBorder ? 0 : 1;
                break;
        }
    }

    get x() { return this._x; }
    get y() { return this._y; }
    get name() { return this._name; }
}