import { EventEmitter } from "events";

export interface LiveData {
    protocol: string;
    value: number;
    timestamp: string;
    source: string;
}

const emitter = new EventEmitter();
let currentValue = 75;

setInterval(() => {
    const value = currentValue + (Math.random() * 10 - 5);
    const data: LiveData = {
        protocol: "SimulatedProtocol",
        value: Math.max(0, Math.min(100, parseFloat(value.toFixed(2)))),
        timestamp: new Date().toISOString(),
        source: "Simulator"
    };
    emitter.emit("data", data);
    currentValue = value;
}, 3000);

export default emitter;