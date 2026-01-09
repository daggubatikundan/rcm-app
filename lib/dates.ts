export function nowISO() {
    return new Date().toISOString();
}

export function parseDate(value: string) {
    return new Date(value);
}
