export class CardVO {
    constructor(
        readonly number: string,
        readonly holderName: string,
        readonly expirationDate: string,
        readonly cvv: string,
    ) {
        this.validate();
    }

    private validate() {
        if (!this.holderName) throw new Error('Card holder required');

        if (!this.luhnCheck(this.number))
            throw new Error('Invalid card number');

        if (!/^\d{3,4}$/.test(this.cvv))
            throw new Error('Invalid CVV');

        const [month, year] = this.expirationDate.split('/');
        const expiry = new Date(2000 + +year, +month);
        if (expiry < new Date())
            throw new Error('Card expired');
    }

    private luhnCheck(card: string): boolean {
        let sum = 0;
        let shouldDouble = false;

        for (let i = card.length - 1; i >= 0; i--) {
            let digit = parseInt(card[i]);
            if (shouldDouble) {
                digit *= 2;
                if (digit > 9) digit -= 9;
            }
            sum += digit;
            shouldDouble = !shouldDouble;
        }
        return sum % 10 === 0;
    }

    get last4() {
        return this.number.slice(-4);
    }
}