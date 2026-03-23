// ฟังก์ชันคำนวณราคารวมพร้อม VAT
function calculateTotal(price, quantity, vatRate = 0.07) {
    const subtotal = price * quantity;
    const vat = subtotal * vatRate;
    return subtotal + vat;
}