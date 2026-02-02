import { TheSieuTocClient, DiscountItem } from '../src';

async function main() {
    // Thay bằng API key thật của bạn
    const client = new TheSieuTocClient('your_api_key_here');

    try {
        // 1. Lấy chiết khấu (Dạng mảng)
        console.log('Đang lấy chiết khấu...');
        const discounts = await client.getDiscounts();
        const viettel = discounts.find((d: DiscountItem) => d.card_type === 'Viettel');
        console.log('Chiết khấu Viettel (10k):', viettel?.discount['10000']);

        // 2. Gửi thẻ
        console.log('Đang gửi thẻ...');
        const submission = await client.submitCard({
            type: 'Viettel',
            mathe: '1234567890123',
            seri: '10001234567',
            menhgia: 10000,
            content: `TEST_${Date.now()}`
        });
        console.log('Kết quả gửi thẻ:', submission);

        // 3. Kiểm tra trạng thái
        if (submission.status === '00') {
            console.log('Đang kiểm tra trạng thái thẻ...');
            const status = await client.checkCardStatus('unique_content_id');
            console.log('Trạng thái:', status);
        }

    } catch (error) {
        console.error('Lỗi:', error);
    }
}

// main();
