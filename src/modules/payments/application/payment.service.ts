import {Injectable} from "@nestjs/common";
import {PaymentRepository} from "../infra/payment.repository";
import {CreatePaymentDto} from "../dto/create-payment.dto";
import {CardVO} from "../domain/card.vo";
import {PaymentStatus} from "../domain/payment-status.enum";

@Injectable()
export class PaymentService {
    constructor(
        private readonly repository: PaymentRepository,
        // private readonly eventPublisher: EventPublisher,
    ) {}

    async process(dto: CreatePaymentDto) {
        await this.simulateDelay();

        const existing = await this.repository.findByOrderId(dto.orderId);

        if (existing) {
            return existing;
        }

        if (dto.amount > 10000)
            return this.decline(dto, 'suspected_fraud');

        if (dto.cardNumber === '4111111111111111')
            return this.approve(dto);

        if (dto.cardNumber === '4000000000000000')
            return this.decline(dto, 'forced_decline');

        const card = new CardVO(
            dto.cardNumber,
            dto.cardHolderName,
            dto.expirationDate,
            dto.cvv,
        );

        return this.approve(dto, card.last4);
    }

    private async approve(dto: CreatePaymentDto, last4?: string) {
        const payment = await this.repository.create({
            orderId: dto.orderId,
            amount: dto.amount,
            cardLast4Digits: last4 || dto.cardNumber.slice(-4),
            status: PaymentStatus.APPROVED,
        });

        // await this.eventPublisher.publish('payment.approved', payment);

        return payment;
    }

    private async decline(dto: CreatePaymentDto, reason: string) {
        const payment = await this.repository.create({
            orderId: dto.orderId,
            amount: dto.amount,
            cardLast4Digits: dto.cardNumber.slice(-4),
            status: PaymentStatus.DECLINED,
            reason,
        });

        // await this.eventPublisher.publish('payment.declined', payment);

        return payment;
    }

    private simulateDelay() {
        return new Promise(resolve =>
            setTimeout(resolve, 1000 + Math.random() * 1000),
        );
    }
}