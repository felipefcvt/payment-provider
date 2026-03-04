import {Injectable} from "@nestjs/common";
import {PrismaService} from "../../../infra/prisma/prisma.service";

@Injectable()
export class PaymentRepository {
    constructor(private prisma: PrismaService) {}

    async create(data: any){
        return this.prisma.payment.create({ data });
    }

    async findByOrderId(orderId: string) {
        return this.prisma.payment.findUnique({
            where: { orderId },
        });
    }
}