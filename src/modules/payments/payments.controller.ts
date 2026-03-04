import {Body, Controller, Post} from "@nestjs/common";
import {PaymentService} from "./application/payment.service";
import {CreatePaymentDto} from "./dto/create-payment.dto";

@Controller('payments')
export class PaymentsController {
    constructor(private readonly service: PaymentService) {}

    @Post()
    async create(@Body() dto: CreatePaymentDto) {
        return this.service.process(dto);
    }
}