export function formatCurrency(value: number, currency = 'USD') {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value);
}

export function centsToDollars(cents: number) {
    return cents / 100;
}
