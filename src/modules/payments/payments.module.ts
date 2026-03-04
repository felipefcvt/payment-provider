import {Module} from "@nestjs/common";
import {PaymentsController} from "./payments.controller";
import {PaymentService} from "./application/payment.service";
import {PrismaService} from "../../infra/prisma/prisma.service";
import {PaymentRepository} from "./infra/payment.repository";

@Module({
    imports: [],
    controllers: [PaymentsController],
    providers: [PaymentService, PrismaService, PaymentRepository],
})
export class PaymentsModule {}