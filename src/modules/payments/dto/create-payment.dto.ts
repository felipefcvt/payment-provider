import {IsNumber, IsString, Matches, Min} from "class-validator";

export class CreatePaymentDto {
    @IsString()
    cardNumber: string;

    @IsString()
    cardHolderName: string;

    @Matches(/^\d{2}\/\d{2}$/)
    expirationDate: string;

    @Matches(/^\d{3,4}$/)
    cvv: string;

    @IsNumber()
    @Min(0.01)
    amount: number;

    @IsString()
    orderId: string;
}