import {Injectable} from "@nestjs/common";

export interface EventPublisher {
    publish(event: string, payload: any): Promise<void>;
}

@Injectable()
export class ConsoleEventPublisher implements EventPublisher {
    async publish(event: string, payload: any) {
        console.log(`[EVENT]: ${event}`, payload);
    }
}