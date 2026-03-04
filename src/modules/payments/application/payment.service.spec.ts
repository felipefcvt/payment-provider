import { Test, TestingModule } from '@nestjs/testing';
import { PaymentService } from './payment.service';
import { PaymentRepository } from '../infra/payment.repository';
import { PaymentStatus } from '../domain/payment-status.enum';

describe('PaymentService', () => {
    let service: PaymentService;
    let repository: PaymentRepository;

    const mockRepository = {
        create: jest.fn(),
        findByOrderId: jest.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                PaymentService,
                {
                    provide: PaymentRepository,
                    useValue: mockRepository,
                },
            ],
        }).compile();

        service = module.get<PaymentService>(PaymentService);
        repository = module.get<PaymentRepository>(PaymentRepository);

        jest.clearAllMocks();
    });

    it('should approve forced card', async () => {
        mockRepository.findByOrderId.mockResolvedValue(null);

        mockRepository.create.mockResolvedValue({
            status: PaymentStatus.APPROVED,
        });

        const result = await service.process({
            cardNumber: '4111111111111111',
            cardHolderName: 'John Doe',
            expirationDate: '12/30',
            cvv: '123',
            amount: 100,
            orderId: '1',
        });

        expect(result.status).toBe(PaymentStatus.APPROVED);
    });

    it('should decline forced card', async () => {
        mockRepository.findByOrderId.mockResolvedValue(null);

        mockRepository.create.mockResolvedValue({
            status: PaymentStatus.DECLINED,
        });

        const result = await service.process({
            cardNumber: '4000000000000000',
            cardHolderName: 'John Doe',
            expirationDate: '12/30',
            cvv: '123',
            amount: 100,
            orderId: '2',
        });

        expect(result.status).toBe(PaymentStatus.DECLINED);
    });

    it('should decline fraud', async () => {
        mockRepository.findByOrderId.mockResolvedValue(null);

        mockRepository.create.mockResolvedValue({
            status: PaymentStatus.DECLINED,
            reason: 'suspected_fraud',
        });

        const result = await service.process({
            cardNumber: '4111111111111111',
            cardHolderName: 'John Doe',
            expirationDate: '12/30',
            cvv: '123',
            amount: 20000,
            orderId: '3',
        });

        expect(result.status).toBe(PaymentStatus.DECLINED);
    });
});